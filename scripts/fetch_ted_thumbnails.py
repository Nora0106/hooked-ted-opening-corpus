#!/usr/bin/env python3
"""Download public TED talk thumbnails used by the prototype UI."""

from __future__ import annotations

import html
import json
import re
import time
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "data" / "corpus.json"
IMAGE_DIR = ROOT / "assets" / "talk-images"
SOURCE_PATH = ROOT / "data" / "image-sources.json"
USER_AGENT = "OpeningWithProofCoursePrototype/1.0 (educational corpus project)"


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read()


def find_og_image(page: bytes) -> str:
    text = page.decode("utf-8", errors="replace")
    match = re.search(
        r'<meta\s+property="og:image"\s+content="([^"]+)"', text, re.IGNORECASE
    )
    if not match:
        raise ValueError("No og:image found")
    return html.unescape(match.group(1))


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    sources = []

    for index, entry in enumerate(data["entries"], start=1):
        target = IMAGE_DIR / f"{entry['talk_id']}.jpg"
        if target.exists() and target.stat().st_size > 1000:
            sources.append(
                {
                    "talk_id": entry["talk_id"],
                    "page_url": entry["talk_url"],
                    "local_path": str(target.relative_to(ROOT)),
                }
            )
            print(f"[{index:02d}/{len(data['entries'])}] cached {target.name}")
            continue

        page = fetch(entry["talk_url"])
        image_url = find_og_image(page)
        image_url = re.sub(r"&w=\d+", "&w=640", image_url)
        target.write_bytes(fetch(image_url))
        sources.append(
            {
                "talk_id": entry["talk_id"],
                "page_url": entry["talk_url"],
                "image_url": image_url,
                "local_path": str(target.relative_to(ROOT)),
            }
        )
        print(f"[{index:02d}/{len(data['entries'])}] saved {target.name}")
        time.sleep(0.5)

    SOURCE_PATH.write_text(
        json.dumps(sources, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Saved {len(sources)} image records to {SOURCE_PATH}")


if __name__ == "__main__":
    main()
