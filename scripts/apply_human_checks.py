#!/usr/bin/env python3
"""Apply completed decisions from the fixed human-review sample."""

from __future__ import annotations

import csv
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SAMPLE = ROOT / "data" / "human-check-sample.csv"
CORPUS = ROOT / "data" / "corpus.json"
CSV_EXPORT = ROOT / "data" / "corpus.csv"


def main() -> None:
    with SAMPLE.open(encoding="utf-8", newline="") as handle:
        decisions = {
            row["entry_id"]: row
            for row in csv.DictReader(handle)
            if row.get("reviewer_decision", "").strip().lower() in {"yes", "no"}
        }

    if not decisions:
        raise SystemExit(
            "No reviewed rows found. Fill reviewer_decision with yes/no in "
            "data/human-check-sample.csv first."
        )

    data = json.loads(CORPUS.read_text(encoding="utf-8"))
    for entry in data["entries"]:
        decision = decisions.get(entry["entry_id"])
        if not decision:
            continue
        entry["human_checked"] = (
            "yes"
            if decision["reviewer_decision"].strip().lower() == "yes"
            else "no"
        )
        entry["review_note"] = decision.get("correction", "").strip()
        entry["review_error_found"] = (
            decision.get("error_found", "").strip().lower() == "yes"
        )

    data["meta"]["human_checked_count"] = sum(
        entry["human_checked"] == "yes" for entry in data["entries"]
    )
    CORPUS.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    with CSV_EXPORT.open(encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        rows = list(reader)
        fields = reader.fieldnames
    if not fields:
        raise ValueError("The corpus CSV has no header row")
    for row in rows:
        decision = decisions.get(row["entry_id"])
        if decision:
            row["human_checked"] = (
                "yes"
                if decision["reviewer_decision"].strip().lower() == "yes"
                else "no"
            )
    with CSV_EXPORT.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)

    print(
        f"Applied {len(decisions)} review decisions; "
        f"{data['meta']['human_checked_count']} entries are now human-checked."
    )


if __name__ == "__main__":
    main()
