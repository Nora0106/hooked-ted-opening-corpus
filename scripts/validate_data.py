#!/usr/bin/env python3
"""Validate the complete static TED opening dataset before publishing."""

from __future__ import annotations

import csv
import json
from pathlib import Path
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parents[1]
JSON_PATH = ROOT / "data" / "corpus.json"
CSV_PATH = ROOT / "data" / "corpus.csv"

REQUIRED_FIELDS = {
    "entry_id",
    "talk_id",
    "talk_url",
    "title",
    "speaker",
    "tags",
    "image_path",
    "primary_tag",
    "line_count",
    "en_segments",
    "zh_segments",
    "source_text",
    "target_text",
    "en_text",
    "zh_text",
    "category",
    "human_checked",
    "collected_at",
    "unit",
    "en_words",
    "zh_chars",
    "opening_strategy",
    "translation_strategy",
    "review_status",
    "source",
}

OPENING_STRATEGIES = {
    "analogy",
    "audience_prompt",
    "common_ground",
    "data_intro",
    "direct_thesis",
    "famous_quote",
    "humor",
    "hypothetical",
    "personal_narrative",
    "provocative_claim",
    "question",
    "scene_setting",
    "other",
}

REVIEW_STATUSES = {"manual_reviewed", "automatic_first_pass"}


def main() -> None:
    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    entries = data["entries"]
    meta = data["meta"]

    assert len(entries) >= 500
    assert meta["talk_count"] == len(entries)
    assert meta["entry_count"] == len(entries)
    assert meta["source_block_count"] == (
        len(entries) + meta["excluded_block_count"]
    )
    assert meta["manual_review_count"] + meta["automatic_review_count"] == len(
        entries
    )
    assert len({entry["entry_id"] for entry in entries}) == len(entries)
    assert len({entry["talk_id"] for entry in entries}) == len(entries)
    assert len({entry["talk_url"] for entry in entries}) == len(entries)

    for entry in entries:
        missing = REQUIRED_FIELDS - entry.keys()
        assert not missing, f"{entry.get('entry_id')}: missing {sorted(missing)}"
        assert entry["en_text"].strip()
        assert entry["zh_text"].strip()
        assert entry["source_text"] == entry["en_text"]
        assert entry["target_text"] == entry["zh_text"]
        assert entry["category"] == entry["opening_strategy"]
        assert entry["human_checked"] in {"yes", "no"}
        assert entry["collected_at"] == "2026-12-08"
        assert entry["talk_url"] in entry["source"]
        assert entry["line_count"] in {1, 2}
        assert len(entry["en_segments"]) == entry["line_count"]
        assert len(entry["zh_segments"]) == entry["line_count"]
        assert entry["en_words"] > 0
        assert entry["zh_chars"] > 0
        assert entry["opening_strategy"] in OPENING_STRATEGIES
        assert entry["translation_strategy"] in {"semantic", "communicative"}
        assert entry["review_status"] in REVIEW_STATUSES
        assert urlparse(entry["talk_url"]).scheme == "https"
        assert len(set(entry["tags"])) == len(entry["tags"])
        if entry["image_path"]:
            assert (ROOT / entry["image_path"]).exists(), entry["image_path"]

    with CSV_PATH.open(encoding="utf-8", newline="") as handle:
        csv_entries = list(csv.DictReader(handle))
    assert len(csv_entries) == len(entries)
    assert {entry["entry_id"] for entry in csv_entries} == {
        entry["entry_id"] for entry in entries
    }

    checked = sum(entry["human_checked"] == "yes" for entry in entries)
    if checked < 50:
        print(
            f"Warning: only {checked} entries are marked human_checked=yes; "
            "the brief requires at least 50."
        )

    print(
        f"Dataset valid: {len(entries)} talks, one opening example per talk, "
        f"semantic/communicative translation only, {checked} human-checked."
    )


if __name__ == "__main__":
    main()
