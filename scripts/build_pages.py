#!/usr/bin/env python3
"""Split the static site into one document per top-level section."""

from __future__ import annotations

import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"

PAGES = {
    "corpus": "corpus-section",
    "insights": "insights-section",
    "report": "report-section",
    "method": "method-section",
}


def main() -> None:
    source = INDEX.read_text(encoding="utf-8")
    head = source.split("<body", 1)[0]
    header_match = re.search(
        r'<header class="site-header">.*?</header>', source, re.DOTALL
    )
    footer_match = re.search(r'<footer class="site-footer">.*?</footer>', source, re.DOTALL)
    if not header_match or not footer_match:
        raise ValueError("Could not find the shared header or footer")

    header = header_match.group(0)
    footer = footer_match.group(0)

    for page, section_class in PAGES.items():
        start_match = re.search(
            rf'<section\b[^>]*\bclass="[^"]*\b{re.escape(section_class)}\b[^"]*"[^>]*>',
            source,
            re.DOTALL,
        )
        if not start_match:
            raise ValueError(f"Could not find section .{section_class}")

        depth = 0
        section_end = None
        for tag in re.finditer(r"<section\b|</section>", source[start_match.start() :]):
            if tag.group(0) == "</section>":
                depth -= 1
            else:
                depth += 1
            if depth == 0:
                section_end = start_match.start() + tag.end()
                break
        if section_end is None:
            raise ValueError(f"Could not find the end of .{section_class}")

        section = source[start_match.start() : section_end]
        section = re.sub(
            r'^(<section\b[^>]*?)\s+hidden(?=[\s>])',
            r"\1",
            section,
            count=1,
        )
        page_source = (
            head
            + f'<body data-page="{page}" data-view="{page}">\n'
            + '    <a class="skip-link" href="#main">Skip to content</a>\n\n'
            + f"    {header}\n\n"
            + '    <main id="main">\n'
            + f"      {section}\n"
            + "    </main>\n\n"
            + f"    {footer}\n"
            + "  </body>\n</html>\n"
        )
        (ROOT / f"{page}.html").write_text(page_source, encoding="utf-8")
        print(f"Wrote {page}.html")


if __name__ == "__main__":
    main()
