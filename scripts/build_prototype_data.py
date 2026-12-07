#!/usr/bin/env python3
"""Build the complete opening-case dataset from the local OPUS TED2013 corpus."""

from __future__ import annotations

import csv
import json
import random
import re
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CORPUS_DIR = ROOT / "en-zh-2"
OUTPUT = ROOT / "data" / "corpus.json"
CSV_OUTPUT = ROOT / "data" / "corpus.csv"
SOURCE_PATH = ROOT / "data" / "image-sources.json"
HUMAN_CHECK_SAMPLE = ROOT / "data" / "human-check-sample.csv"
COLLECTED_AT = "2026-12-08"
HUMAN_CHECK_SEED = 2026


def read_blocks(path: Path) -> list[list[str]]:
    lines = path.read_text(encoding="utf-8").splitlines()
    blocks: list[list[str]] = []
    current: list[str] = []

    for line in lines:
        if line.startswith("http://www.ted.com/talks/"):
            if current:
                blocks.append(current)
            current = [line]
        elif current:
            current.append(line)

    if current:
        blocks.append(current)
    return blocks


def slug_from_url(url: str) -> str:
    path = url.split("/talks/", 1)[-1]
    path = path.replace("lang/zh-cn/", "")
    return path.removesuffix(".html")


def speaker_from_title(title: str, slug: str) -> str:
    if ": " in title:
        candidate = title.split(": ", 1)[0].strip()
        if candidate and len(candidate.split()) <= 6:
            return candidate

    speaker_slug = slug.split("_")[:2]
    return " ".join(part.capitalize() for part in speaker_slug)


def classify_opening(text: str) -> str:
    """Return a transparent first-pass category for one English opening."""
    opening = text.strip()
    lower = opening.lower()

    if re.match(
        r"^(thank you|thanks|good morning|good afternoon|good evening|"
        r"hello\b|hi\b|welcome\b)",
        lower,
    ):
        return "other"
    if opening.startswith(('"', "“")) or re.search(
        r"\b(as .{0,45} (once )?said|quoting|quote|words of)\b", lower
    ):
        return "famous_quote"
    if "?" in opening:
        return "question"
    if re.match(
        r"^(imagine|picture|suppose|what if|let us imagine|let's imagine|"
        r"think about|consider)",
        lower,
    ):
        return "hypothetical"
    if re.match(
        r"^(let's|let me|i'd like you to|i want you to|what i'd like you to|"
        r"please|raise your hand|close your eyes|look at|take a look|"
        r"think about|ask yourself)",
        lower,
    ):
        return "audience_prompt"
    if re.search(
        r"\b(we all|all of us|most of us|many of us|we know|we have all|"
        r"we've all|you probably|you know)\b",
        lower,
    ):
        return "common_ground"
    if re.search(
        r"\b(is like|are like|imagine .* as|think of .* as|metaphor|analogy)\b",
        lower,
    ):
        return "analogy"
    if re.search(r"\b(joke|funny|laugh|comedy|humou?r|hilarious)\b", lower):
        return "humor"
    if re.search(
        r"\b(i was|i had|i got|i grew|my mother|my father|my wife|my husband|"
        r"my daughter|my son|my family|when i|i remember|i became|i started|"
        r"i met|i discovered|i learned|i found|i decided|i've spent|i have spent)\b",
        lower,
    ):
        return "personal_narrative"
    if re.match(
        r"^(in |on |at |back in |last |yesterday|one day|there was|there is a place)",
        lower,
    ) and re.search(
        r"\b(19\d\d|20\d\d|morning|night|city|village|country|street|room|"
        r"year|day|summer|winter)\b",
        lower,
    ):
        return "scene_setting"
    if re.search(r"\b\d[\d,.]*\b", lower) and re.search(
        r"\b(percent|million|billion|thousand|hundred|people|population|data|"
        r"study|survey|average|kilometers?|miles?|years?)\b",
        lower,
    ):
        return "data_intro"
    if re.search(
        r"\b(i believe|i think|the problem is|the truth is|nobody|everyone|"
        r"never|nothing|we need|we must|the world is)\b",
        lower,
    ):
        return "provocative_claim"
    if re.search(
        r"\b(i'm going to|i am going to|today i|in this talk|i'd like to|"
        r"i would like to|i want to talk|i want to tell|let me tell)\b",
        lower,
    ):
        return "direct_thesis"
    return "direct_thesis"


def classify_translation(en_text: str, zh_text: str) -> str:
    """Estimate Newmark's dominant orientation from structural distance.

    This is deliberately conservative: semantic translation is the default,
    while clear expansion, compression or loss of question structure is marked
    communicative for the first pass.
    """
    en_words = re.findall(r"\b[\w’'-]+\b", en_text)
    zh_chars = re.findall(r"[\u4e00-\u9fff]", zh_text)
    ratio = len(zh_chars) / max(1, len(en_words))

    if "?" in en_text and "？" not in zh_text and "?" not in zh_text:
        return "communicative"
    if ratio < 1.13 or ratio > 2.06:
        return "communicative"
    if re.search(r"(换句话说|也就是说|说白了|其实|不妨|大家想想)", zh_text):
        return "communicative"
    return "semantic"


def load_image_paths() -> dict[str, str]:
    """Map the reviewed talk slugs to their locally cached TED photographs."""
    if not SOURCE_PATH.exists():
        return {}
    records = json.loads(SOURCE_PATH.read_text(encoding="utf-8"))
    paths = {}
    for record in records:
        slug = slug_from_url(record["page_url"])
        local_path = ROOT / record["local_path"]
        if local_path.exists():
            paths[slug] = record["local_path"]
    return paths


def main() -> None:
    en_blocks = read_blocks(CORPUS_DIR / "TED2013.en-zh.en")
    zh_blocks = read_blocks(CORPUS_DIR / "TED2013.en-zh.zh")

    if len(en_blocks) != len(zh_blocks):
        raise ValueError(
            f"Block mismatch: {len(en_blocks)} English vs {len(zh_blocks)} Chinese"
        )

    candidates = []
    excluded = []
    for source_index, (en, zh) in enumerate(
        zip(en_blocks, zh_blocks), start=1
    ):
        if len(en) < 9 or len(zh) < 9:
            excluded.append(
                {
                    "source_index": source_index,
                    "reason": "No usable subtitle text",
                    "slug": slug_from_url(en[0]) if en else "",
                }
            )
            continue

        en_slug = slug_from_url(en[0])
        zh_slug = slug_from_url(zh[0])
        if en_slug != zh_slug:
            excluded.append(
                {
                    "source_index": source_index,
                    "reason": "English and Chinese sources do not align",
                    "slug": en_slug,
                }
            )
            continue

        en_lines = [line.strip() for line in en[5:] if line.strip()]
        zh_lines = [line.strip() for line in zh[5:] if line.strip()]
        if len(en_lines) < 2 or len(zh_lines) < 2:
            excluded.append(
                {
                    "source_index": source_index,
                    "reason": "Fewer than two aligned subtitle lines",
                    "slug": en_slug,
                }
            )
            continue

        tags = [tag.strip() for tag in en[2].split(",") if tag.strip()]
        candidates.append(
            {
                "source_index": source_index,
                "slug": en_slug,
                "url": en[0]
                .replace("http://", "https://")
                .removesuffix(".html"),
                "description": en[1].strip(),
                "tags": tags,
                "duration_sec": int(en[3]) if en[3].isdigit() else None,
                "title": en[4].strip(),
                "zh_title": zh[4].strip(),
                "en_lines": en_lines,
                "zh_lines": zh_lines,
            }
        )

    if len({row["slug"] for row in candidates}) != len(candidates):
        raise ValueError("Duplicate TED talk slugs found in the source corpus")

    # One opening example per talk. A second subtitle line is included only when
    # it is required to understand the opening move.
    opening_line_counts = {
        "alan_kay_shares_a_powerful_idea_about_ideas": 2,
        "derek_sivers_how_to_start_a_movement": 1,
        "kamal_meattle_on_how_to_grow_your_own_fresh_air": 2,
        "robert_thurman_on_compassion": 2,
        "jamil_abu_wardeh_bringing_comedy_to_the_axis_of_evil": 2,
        "majora_carter_s_tale_of_urban_renewal": 1,
        "adam_ostrow_after_your_final_status_update": 2,
        "paola_antonelli_treats_design_as_art": 2,
        "alisa_miller_shares_the_news_about_the_news": 1,
        "kakenya_ntaiya_a_girl_who_demanded_school": 2,
        "sanjay_dastoor_a_skateboard_with_a_boost": 1,
        "steven_strogatz_on_sync": 1,
        "richard_dawkins_on_militant_atheism": 1,
        "jeff_hawkins_on_how_brain_science_will_change_computing": 1,
        "lennart_green_does_close_up_card_magic": 1,
        "roger_ebert_remaking_my_voice": 1,
        "sherwin_nuland_on_hope": 1,
        "kevin_kelly_on_the_next_5_000_days_of_the_web": 2,
        "kwabena_boahen_on_a_computer_that_works_like_the_brain": 2,
        "yoav_medan_ultrasound_surgery_healing_without_cuts": 2,
    }

    # Prototype coding follows Newmark's broad semantic/communicative
    # distinction. It identifies the dominant orientation, not an exclusive
    # property: one subtitle can contain both semantic and communicative moves.
    coding = {
        "alan_kay_shares_a_powerful_idea_about_ideas": {
            "opening_strategy": "analogy",
            "translation_strategy": "semantic",
        },
        "derek_sivers_how_to_start_a_movement": {
            "opening_strategy": "direct_thesis",
            "translation_strategy": "semantic",
        },
        "kamal_meattle_on_how_to_grow_your_own_fresh_air": {
            "opening_strategy": "personal_narrative",
            "translation_strategy": "semantic",
        },
        "robert_thurman_on_compassion": {
            "opening_strategy": "famous_quote",
            "translation_strategy": "semantic",
        },
        "jamil_abu_wardeh_bringing_comedy_to_the_axis_of_evil": {
            "opening_strategy": "humor",
            "translation_strategy": "communicative",
        },
        "majora_carter_s_tale_of_urban_renewal": {
            "opening_strategy": "common_ground",
            "translation_strategy": "communicative",
        },
        "adam_ostrow_after_your_final_status_update": {
            "opening_strategy": "data_intro",
            "translation_strategy": "semantic",
        },
        "paola_antonelli_treats_design_as_art": {
            "opening_strategy": "hypothetical",
            "translation_strategy": "communicative",
        },
        "alisa_miller_shares_the_news_about_the_news": {
            "opening_strategy": "question",
            "translation_strategy": "semantic",
        },
        "kakenya_ntaiya_a_girl_who_demanded_school": {
            "opening_strategy": "scene_setting",
            "translation_strategy": "semantic",
        },
        "sanjay_dastoor_a_skateboard_with_a_boost": {
            "opening_strategy": "data_intro",
            "translation_strategy": "communicative",
        },
        "steven_strogatz_on_sync": {
            "opening_strategy": "question",
            "translation_strategy": "communicative",
        },
        "richard_dawkins_on_militant_atheism": {
            "opening_strategy": "humor",
            "translation_strategy": "communicative",
        },
        "jeff_hawkins_on_how_brain_science_will_change_computing": {
            "opening_strategy": "personal_narrative",
            "translation_strategy": "communicative",
        },
        "lennart_green_does_close_up_card_magic": {
            "opening_strategy": "direct_thesis",
            "translation_strategy": "communicative",
        },
        "roger_ebert_remaking_my_voice": {
            "opening_strategy": "provocative_claim",
            "translation_strategy": "semantic",
        },
        "sherwin_nuland_on_hope": {
            "opening_strategy": "personal_narrative",
            "translation_strategy": "communicative",
        },
        "kevin_kelly_on_the_next_5_000_days_of_the_web": {
            "opening_strategy": "data_intro",
            "translation_strategy": "semantic",
        },
        "kwabena_boahen_on_a_computer_that_works_like_the_brain": {
            "opening_strategy": "personal_narrative",
            "translation_strategy": "semantic",
        },
        "yoav_medan_ultrasound_surgery_healing_without_cuts": {
            "opening_strategy": "personal_narrative",
            "translation_strategy": "communicative",
        },
    }

    image_paths = load_image_paths()
    entries = []
    for talk in candidates:
        talk_id = f"ted2013-{talk['source_index']:04d}"
        code = coding.get(talk["slug"], {})
        line_count = opening_line_counts.get(talk["slug"], 1)
        en_segments = talk["en_lines"][:line_count]
        zh_segments = talk["zh_lines"][:line_count]
        en_text = " ".join(en_segments)
        zh_text = " ".join(zh_segments)
        en_words = re.findall(r"\b[\w’'-]+\b", en_text)
        zh_chars = re.findall(r"[\u4e00-\u9fff]", zh_text)
        opening_strategy = code.get(
            "opening_strategy", classify_opening(en_segments[0])
        )
        translation_strategy = code.get(
            "translation_strategy", classify_translation(en_text, zh_text)
        )

        entries.append(
            {
                "entry_id": f"{talk_id}-opening",
                "talk_id": talk_id,
                "talk_url": talk["url"],
                "title": talk["title"],
                "speaker": speaker_from_title(talk["title"], talk["slug"]),
                "tags": talk["tags"],
                "primary_tag": talk["tags"][0] if talk["tags"] else "other",
                "duration_sec": talk["duration_sec"],
                "image_path": image_paths.get(talk["slug"], ""),
                "line_count": line_count,
                "en_segments": en_segments,
                "zh_segments": zh_segments,
                "source_text": en_text,
                "target_text": zh_text,
                "category": opening_strategy,
                "en_text": en_text,
                "zh_text": zh_text,
                "en_words": len(en_words),
                "zh_chars": len(zh_chars),
                "opening_strategy": opening_strategy,
                "translation_strategy": translation_strategy,
                "has_question": "?" in en_text,
                "review_status": (
                    "manual_reviewed" if code else "automatic_first_pass"
                ),
                "human_checked": "yes" if code else "no",
                "collected_at": COLLECTED_AT,
                "unit": "sentence pair",
                "source": (
                    f"OPUS TED2013 v1.1; {talk['url']}; "
                    f"collected {COLLECTED_AT}"
                ),
            }
        )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(
            {
                "meta": {
                    "title": "Hooked!",
                    "status": "full corpus",
                    "source": "OPUS TED2013 v1.1",
                    "collected_at": COLLECTED_AT,
                    "human_check_sample_seed": HUMAN_CHECK_SEED,
                    "talk_count": len(entries),
                    "entry_count": len(entries),
                    "source_block_count": len(en_blocks),
                    "excluded_block_count": len(excluded),
                    "excluded_blocks": excluded,
                    "manual_review_count": sum(
                        entry["review_status"] == "manual_reviewed"
                        for entry in entries
                    ),
                    "automatic_review_count": sum(
                        entry["review_status"] == "automatic_first_pass"
                        for entry in entries
                    ),
                    "human_checked_count": sum(
                        entry["human_checked"] == "yes" for entry in entries
                    ),
                    "opening_strategy_counts": dict(
                        Counter(
                            entry["opening_strategy"] for entry in entries
                        )
                    ),
                    "translation_strategy_counts": dict(
                        Counter(
                            entry["translation_strategy"] for entry in entries
                        )
                    ),
                    "note": (
                        "Every usable TED2013 talk appears once. The reviewed "
                        "starter set keeps its manual labels; remaining labels "
                        "are a transparent automatic first pass."
                    ),
                },
                "entries": entries,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )

    fields = [
        "entry_id",
        "talk_id",
        "talk_url",
        "title",
        "speaker",
        "primary_tag",
        "tags",
        "image_path",
        "line_count",
        "en_text",
        "zh_text",
        "source_text",
        "target_text",
        "category",
        "human_checked",
        "collected_at",
        "unit",
        "en_words",
        "zh_chars",
        "opening_strategy",
        "translation_strategy",
        "has_question",
        "review_status",
        "source",
    ]
    with CSV_OUTPUT.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        for entry in entries:
            row = {field: entry.get(field, "") for field in fields}
            row["tags"] = "|".join(entry["tags"])
            writer.writerow(row)

    review_sample = random.Random(HUMAN_CHECK_SEED).sample(
        entries, k=min(50, len(entries))
    )
    review_fields = [
        "entry_id",
        "talk_url",
        "source_text",
        "target_text",
        "category",
        "translation_strategy",
        "review_status",
        "human_checked",
        "reviewer_decision",
        "error_found",
        "correction",
        "source",
    ]
    with HUMAN_CHECK_SAMPLE.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=review_fields)
        writer.writeheader()
        for entry in review_sample:
            writer.writerow({field: entry.get(field, "") for field in review_fields})

    print(
        f"Wrote {len(entries)} opening examples from {len(entries)} talks "
        f"({len(excluded)} source blocks excluded)."
    )
    print(f"Human-check sample: {HUMAN_CHECK_SAMPLE} (seed {HUMAN_CHECK_SEED})")
    print(f"JSON: {OUTPUT}")
    print(f"CSV:  {CSV_OUTPUT}")


if __name__ == "__main__":
    main()
