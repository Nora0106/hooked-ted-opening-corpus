# Hooked!

A static, bilingual corpus studying how TED speakers open talks and
how those openings appear in Simplified Chinese subtitles.

## Current corpus

- 1,113 TED talks from the local OPUS TED2013 v1.1 corpus
- 1,113 opening examples, one per talk; each contains one subtitle line or two
  adjacent lines that need one another
- All 1,124 source blocks were checked; 11 music or performance blocks without
  usable subtitle text were excluded
- Bilingual search and filters for opening strategy, translation strategy and
  topic, plus human-review status
- Opening coding includes question, personal narrative, data introduction,
  common ground, famous quotation, provocative claim, humour, analogy,
  hypothetical, scene setting and other explicit categories
- Translation coding follows Newmark's broad semantic/communicative distinction
- A full English/Chinese interface switch that covers the learning report and
  all interactive chart labels
- Separate Overview, Corpus, Insights, Report and Method pages instead of one
  continuous scrolling document
- English is the default language on every fresh page load; Chinese is available
  through the header switch
- Three linked visualizations: opening-strategy bars, a strategy-by-translation
  heatmap and an opening-to-translation flow
- Shared filters update all three visualizations and a matching data table
- Chart controls support switching the opening-category order
- Official TED talk thumbnails stored locally for the three homepage examples
- Twenty reviewed starter cases retain manual labels; the remaining entries
  use a documented automatic first-pass classification
- A fixed-seed sample of 50 entries is generated for the required manual check
- A bilingual codebook documents definitions, theory sources, decision rules,
  examples and boundary cases
- A separate AI use declaration records tools, responsibilities and an example
  error
- Dedicated Codebook and AI Use pages are available from the main navigation
- Learning report sections cover origin, background, gap, questions, method,
  analysis, conclusion and reflection
- A short learning report, method note and downloadable JSON/CSV data

The categories in this prototype are an AI-assisted first pass and must not be
treated as final research findings.

## Run locally

The site uses a static JSON fetch, so open it through a local server rather than
directly from the file system:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Rebuild corpus data

```sh
python3 scripts/build_prototype_data.py
```

This reads the local files in `en-zh-2/`, imports every talk with aligned
English and Chinese subtitle lines, creates one opening example per talk and
writes `data/corpus.json`, `data/corpus.csv` and the fixed-seed review sample
`data/human-check-sample.csv`. The exported data includes the brief's required
`source_text`, `target_text`, `source`, `category` and `human_checked` fields.

Validate the generated files after rebuilding:

```sh
python3 scripts/validate_data.py
```

The required 50-case manual review worksheet is
`data/human-check-sample.csv`. Set `reviewer_decision` to `yes` or `no`,
record whether an error was found, and add a correction where necessary. After
checking the sample, apply the decisions with:

```sh
python3 scripts/apply_human_checks.py
python3 scripts/validate_data.py
```

Twenty entries from the earlier reviewed starter set are currently marked
`human_checked=yes`. The fixed-seed sample must still receive the required
direct human review before the project can claim the full 50-entry check.

Rebuild the standalone section pages after editing the shared source page:

```sh
python3 scripts/build_pages.py
```

## Source and attribution

The corpus in `en-zh-2/` is OPUS TED2013 v1.1, a parallel corpus of TED talk
subtitles supplied through CASMACAT and WIT3. Cite:

Tiedemann, J. (2012). Parallel Data, Tools and Interfaces in OPUS. *Proceedings
of the Eighth International Conference on Language Resources and Evaluation
(LREC 2012)*.

The site publishes short aligned excerpts with original talk links; it
does not redistribute the complete transcripts.

Talk thumbnails are displayed with links to their original TED talk pages. Their
source pages and local file mappings are recorded in
`data/image-sources.json`.
