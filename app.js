const LABELS = {
  en: {
    strategy: {
      analogy: "Analogy",
      audience_prompt: "Audience prompt",
      common_ground: "Common ground",
      data_intro: "Data introduction",
      direct_thesis: "Direct thesis",
      famous_quote: "Famous quotation",
      humor: "Humor",
      hypothetical: "Hypothetical",
      personal_narrative: "Personal narrative",
      provocative_claim: "Provocative claim",
      question: "Question",
      scene_setting: "Scene setting",
      other: "Greeting / warm-up",
    },
    translation: {
      semantic: "Semantic translation",
      communicative: "Communicative translation",
    },
    humanChecked: {
      yes: "Human checked",
      no: "First-pass only",
    },
  },
  zh: {
    strategy: {
      analogy: "类比",
      audience_prompt: "观众互动",
      common_ground: "共识",
      data_intro: "数据引入",
      direct_thesis: "直接论点",
      famous_quote: "名人名言",
      humor: "幽默",
      hypothetical: "假设情境",
      personal_narrative: "个人叙事",
      provocative_claim: "反差论断",
      question: "提问",
      scene_setting: "场景描写",
      other: "问候开场",
    },
    translation: {
      semantic: "语义翻译",
      communicative: "交际翻译",
    },
    humanChecked: {
      yes: "已人工核验",
      no: "仅自动初判",
    },
  },
};

const TRANSLATION_COLORS = {
  semantic: "#3157c8",
  communicative: "#e04d32",
};

const HERO_SAMPLE_SLUGS = {
  question: "alisa_miller_shares_the_news_about_the_news",
  data_intro: "adam_ostrow_after_your_final_status_update",
  personal_narrative: "kamal_meattle_on_how_to_grow_your_own_fresh_air",
};

const UI_TEXT = {
  en: {
    title: "Hooked! — TED opening corpus",
    metaDescription:
      "A bilingual TED opening corpus studying opening strategies and semantic or communicative Chinese subtitle choices.",
    skip: "Skip to content",
    navLabel: "Main navigation",
    navOverview: "Overview",
    navCorpus: "Corpus",
    navInsights: "Insights",
    navReport: "Report",
    navMethod: "Method",
    navCodebook: "Codebook",
    navAiUse: "AI use",
    languageLabel: "Language",
    prototype: "{count}-talk corpus",
    wordmark: "Hooked!",
    heroTitleHtml: "Hooked!",
    heroEyebrow: "A bilingual opening corpus",
    heroIntro:
      "How TED speakers pull an audience into a talk—and how Simplified Chinese subtitles carry that opening to another audience.",
    explore: "Explore the openings",
    readReport: "Read the learning report",
    openingQuestion: "Opening question",
    samplerLabel: "Interactive opening samples",
    samplerTitle: "Three ways to begin",
    samplerMeta: "Interactive sample",
    samplerHint: "Choose a move to compare",
    tedTalk: "TED talk",
    samplePosition: "{index} / 3",
    sampleStrategy: "Opening move",
    sampleTranslation: "Translation",
    sheetNoteOne: "A question opens the frame",
    sheetNoteTwo:
      "Chinese keeps the question and makes “the way we see the world” explicit",
    photoNote: "TED talk images · linked to sources",
    ledgerLabel: "Corpus facts",
    ledgerTalks: "talks with aligned bilingual openings",
    ledgerExamples: "opening examples, one per talk",
    ledgerStrategies: "opening strategies in the current scheme",
    ledgerTranslations: "Newmark translation orientations",
    briefIndex: "Research frame",
    briefTitle:
      "What do speakers use to grab an audience? Where do the subtitles place their emphasis?",
    briefBody:
      "This study extracts complete opening segments from TED talks—one sentence or two closely linked sentences—and examines both the strategies speakers use to create attention and, through Newmark's translation theory, how the Chinese subtitles balance “fidelity to the source” with “carrying the emotional pull.”",
    workingQuestions: "Working questions",
    questionOne: "Which strategies do TED speakers use to begin?",
    questionTwo:
      "When do Chinese subtitles move toward semantic or communicative translation?",
    questionThree:
      "Which opening strategies appear with each translation orientation?",
    corpusEyebrow: "Corpus explorer",
    corpusTitle: "One opening, one case.",
    corpusIntro:
      "Search both languages, filter the opening strategy or translation orientation, and open the original TED record for context.",
    filterLabel: "Corpus filters",
    filterTitle: "Filter the openings",
    reset: "Reset",
    searchLabel: "Search English or Chinese",
    searchPlaceholder: "Try “data” or “新闻”",
    strategyLabel: "Category / opening strategy",
    translationLabel: "Translation strategy",
    topicLabel: "Topic tag",
    humanCheckedLabel: "Human checked",
    clearFilters: "Clear filters",
    allStrategies: "All opening strategies",
    allTranslations: "All translation strategies",
    allTopics: "All topics",
    allHumanChecked: "All review statuses",
    humanCheckedYes: "Human checked",
    humanCheckedNo: "First-pass only",
    activeSearch: "Search: “{value}”",
    activeTopic: "Topic: {value}",
    activeHumanCheck: "Review status: {value}",
    removeFilter: "Remove filter: {value}",
    resultSummary:
      "Showing {shown} of {examples} opening examples · {talks} talks",
    noResultsTitle: "No openings match this combination.",
    noResultsBody:
      "Try a broader search, remove one filter, or reset the sample.",
    resetFilters: "Reset filters",
    loadMore: "Show {count} more openings",
    unitOne: "1 opening line",
    unitMany: "{count} linked opening lines",
    entryStats: "{words} English words · {chars} Chinese characters",
    viewSource: "View TED source",
    heatmapCorner: "Opening strategy",
    translationLegend: "Translation strategy legend",
    flowSource: "Opening strategy",
    flowTarget: "Translation strategy",
    scatterAria:
      "Scatter plot comparing English opening word counts with Simplified Chinese character counts.",
    axisWords: "English words in the opening example",
    axisChars: "Chinese characters",
    pointAria:
      "{speaker}: {words} English words and {chars} Chinese characters. {translation}.",
    pointStats: "{words} words → {chars} characters · {translation}",
    chartBarAria: "{strategy}: {count} talks. Select to filter the corpus.",
    chartCellAria:
      "{strategy} with {translation}: {count} opening examples.",
    openSource: "Open the TED source",
    insightsEyebrow: "Interactive insights",
    insightsTitle: "Where opening strategies meet translation choices.",
    insightsIntro:
      "Select a bar, heatmap cell or flow path to filter the corpus. All three views use the same {count} opening examples.",
    openingChartTitle: "How the talks begin",
    openingChartDesc:
      "Which opening strategies are most common in the corpus?",
    openingSortLabel: "Sort categories",
    sortByCount: "Most frequent",
    sortByLabel: "Alphabetical",
    heatmapTitle: "Opening strategy × translation strategy",
    heatmapDesc:
      "How does each opening strategy divide between semantic and communicative translation?",
    flowTitle: "From opening move to translation",
    flowDesc:
      "How do opening strategies connect to the two translation orientations across the filtered corpus?",
    mixCases: "cases",
    selectedOpening: "The opening behind this path",
    selectionEmpty:
      "Pick a flow, an opening strategy or a translation direction on the left. Its opening will appear here.",
    insightFilterLabel: "Filter all visualizations",
    insightCategoryLabel: "Category",
    insightTableTitle: "Matching openings",
    insightTableSummary: "Showing {shown} of {total} matching openings",
    openFilteredCorpus: "Open filtered corpus",
    exportFilteredCsv: "Download filtered CSV",
    checkedBadge: "Human checked",
    uncheckedBadge: "First-pass only",
    tableSpeaker: "Speaker",
    tableOpening: "Opening",
    tableCategory: "Category",
    tableTranslation: "Translation",
    tableReview: "Review",
    reportEyebrow: "Learning report",
    reportTitle: "What the shorter unit changed",
    reportDeck:
      "A concise account of the revised unit, the opening categories and Newmark's two translation orientations.",
    reportHeadingOne: "Why one opening example per talk",
    reportParagraphOne:
      "The earlier four-line windows made the boundary consistent, but they often split a single rhetorical move into fragments. The revised design keeps one subtitle line when it can stand alone and adds a second only when the two lines are difficult to understand separately. This makes the unit closer to the example a reader would actually discuss.",
    reportParagraphTwo:
      "Each example now receives one dominant opening strategy. Personal narrative combines stories, lived experience and self-introduction. Data introduction starts with a number, size or measurable claim; common ground begins from a premise the audience already recognises; a famous quotation begins through another recognised voice. Provocative claim names a strong statement that deliberately challenges an expectation. The categories are not exclusive in principle, but one primary move is recorded for comparison.",
    reportQuote:
      "“The translation is not a second copy of the opening. It is another attempt to make the same opening move work for a Chinese audience.”",
    reportHeadingTwo: "Semantic and communicative translation",
    reportParagraphThree:
      "Following Peter Newmark, semantic translation stays close to the contextual meaning and form of the source, while communicative translation works toward a natural effect for target readers. Subtitles routinely combine both. The prototype therefore records the dominant orientation of each opening rather than claiming that every word belongs exclusively to one camp.",
    reportParagraphFour:
      "The expanded corpus contains {count} opening examples. The original 20 reviewed examples keep their manual labels; the remaining entries use a transparent first-pass rule set and require further human checking. The category totals are therefore a working description of the corpus, not final evidence about TED subtitles.",
    reportHeadingThree: "What AI helped with—and what it could not decide",
    reportParagraphFive:
      "AI helped parse the parallel corpus, form one- or two-line opening units and propose first-pass categories. It cannot decide by itself whether a category is defensible or whether a translation is dominantly semantic. The researcher must check the boundary, compare both languages and revise the label. Those decisions remain visible as part of the project.",
    reportTitleNew: "Hooked!: from attention to subtitle choice",
    reportDeckNew:
      "How a bilingual corpus makes TED opening moves visible and asks what Chinese subtitles preserve, adapt or recreate.",
    reportOriginTitle: "Origin",
    reportOriginBody:
      "TED speakers compete for attention from their first sentence. I wanted to understand what they do in those opening seconds and whether Chinese subtitles keep, adjust or recreate that effect.",
    reportBackgroundTitle: "Background",
    reportBackgroundBody:
      "Parallel subtitle corpora support broad translation research, but full transcripts make it difficult to inspect recurring opening moves. Newmark's semantic and communicative orientations provide a focused way to compare closeness to the source with attention to the target audience's response.",
    reportGapTitle: "Gap",
    reportGapBody:
      "Most subtitle search tools are organized around generic sentence pairs rather than rhetorical function. This project creates an opening-specific bridge: each case links a speaker's first move, its Chinese subtitle, a translation orientation and the original TED talk.",
    reportQuestionsTitle: "Questions",
    reportQuestionsBody:
      "Which opening strategies recur in TED talks? How do semantic and communicative translation distribute across those strategies? And when the opening changes in Chinese, what kind of effect is being recreated?",
    reportMethodTitle: "Method",
    reportMethodBody:
      "I used OPUS TED2013 v1.1. All 1,124 talk blocks were checked; 1,113 with usable aligned subtitle lines were retained and 11 music or performance blocks without subtitle text were excluded. Each talk contributes one opening case. The current coding scheme contains 13 opening categories and Newmark's two translation orientations. The first 20 cases retain reviewed labels; the remaining labels are marked as a reproducible first pass, and a fixed-seed 50-case review sample is provided for verification.",
    reportAnalysisTitle: "Analysis",
    reportAnalysisBody:
      "“How the talks begin” shows the distribution of opening moves: direct thesis is the largest category at 664 of 1,113 cases, followed by personal narrative at 128 and question at 89. “Opening strategy × translation strategy” shows how each opening move divides between semantic and communicative translation. “From opening move to translation” follows the same cases as paths, making the concentration of semantic translation visible: 874 cases are semantic in the current first pass and 239 are communicative. These totals should be read as corpus evidence, not as a final claim about all TED subtitles.",
    reportConclusionTitle: "Conclusion",
    reportConclusionBody:
      "The project turns 1,113 bilingual opening excerpts into a searchable and visual corpus. It shows that opening moves can be compared systematically and that subtitles often preserve the proposition while changing the wording through which its effect reaches Chinese viewers. The shared filters keep this interpretation accountable to the examples.",
    reportReflectionTitle: "Reflection",
    reportReflectionBody:
      "The hardest part was not building the interface but keeping the unit, categories and evidence consistent. AI was useful for extracting data, drafting code and proposing a first pass, but it could not decide whether a category boundary was defensible or whether a translation truly preserved the opening's effect. A useful next step would be to complete the human review of the fixed sample and compare our labels with a second coder.",
    methodEyebrow: "Method and sources",
    methodTitle: "{count} talks, {count} complete opening cases.",
    methodSampleTitle: "Sample",
    methodSampleBody:
      "The corpus contains {count} English-language TED talks from the local OPUS TED2013 release. All 1,124 source blocks were checked; 11 music or performance blocks without usable subtitle lines were excluded.",
    methodUnitTitle: "Unit",
    methodUnitBody:
      "Each entry is one opening case. It contains one subtitle line, or two adjacent lines when the second is needed to understand the first.",
    methodCodingTitle: "Coding",
    methodCodingBody:
      "The original 20 reviewed cases keep manual labels. The remaining cases receive a deterministic first-pass label from opening cues and structural distance between the English and Chinese subtitle. Every case records one dominant opening strategy and one Newmark orientation, but the automatic labels still require human review.",
    methodSourceTitle: "Source and limits",
    methodSourceBody:
      "The data come from OPUS TED2013 v1.1, originally provided through CASMACAT and WIT3. This historical release has no subtitle timecodes, and automatic labels remain provisional until reviewed against the source talks.",
    methodFieldsTitle: "Required data fields",
    methodFieldsBody:
      "Every row exposes source_text, target_text, source, category and human_checked, alongside the opening-specific fields used by the interface. Each source value includes the corpus version, TED URL and collection date.",
    methodReviewTitle: "Review protocol",
    methodReviewBody:
      "The earlier 20 cases retain reviewed labels. A separate fixed-seed sample of 50 cases is published for direct checking against TED; only entries explicitly confirmed by the researcher are marked human_checked=yes.",
    methodLogTitle: "Codebook changes",
    methodLogBody:
      "The coding unit was shortened from a four-line window to one complete line or two closely linked lines. Greeting/warm-up and audience prompt were separated so that social openings and direct requests were not forced into question or thesis categories.",
    downloadJson: "Download corpus JSON",
    downloadCsv: "Download annotations as CSV",
    downloadReview: "Download the 50-case review sample",
    visitOpus: "Visit the OPUS corpus record",
    codebookEyebrow: "Classification scheme",
    aiUseEyebrow: "AI use declaration",
    aiUseTitle: "How AI was used",
    aiUseIntro:
      "This declaration records the division of labour between the AI agent and the researcher. AI supported the work; it did not replace the responsibility for checking the corpus, interpreting translation choices or submitting the project.",
    aiToolsTitle: "Tools and model",
    aiToolsBody:
      "OpenAI Codex desktop agent, based on GPT-5. The interface did not expose a more specific model snapshot. No separate machine translation system was used to generate corpus entries.",
    aiTasksTitle: "What AI was asked to do",
    aiTasksBody:
      "AI parsed the local OPUS files, generated JSON and CSV data, drafted the static website and interactive charts, proposed first-pass categories, drafted interface copy, and helped audit the site against the project brief.",
    aiHumanTitle: "What the researcher checked",
    aiHumanBody:
      "The researcher chose the topic and the translation framework, reviewed the site's visual and interaction requirements, requested changes to the classification and presentation, and checked the published website. The earlier reviewed starter set is marked human_checked=yes; newly sampled cases remain no until the reviewer confirms them directly.",
    aiPromptsTitle: "Prompts that worked",
    aiPromptsBody:
      "“Build a bilingual TED opening corpus from the local OPUS files, with one traceable opening case per talk and downloadable JSON and CSV.” And: “Audit the site against the brief and identify every missing data field, report section and visualization requirement.”",
    aiErrorTitle: "One AI error and the correction",
    aiErrorBody:
      "The first Sankey chart multiplied a fixed ribbon thickness by the number of cases. Once the corpus grew to 1,113 entries, the largest path became far wider than the chart and the diagram collapsed into overlapping bands. The error was visible in the rendered page. The chart was rebuilt with a scaled plot area, complete labels and a focus interaction.",
    aiLimitTitle: "Where human judgement remains essential",
    aiLimitBody:
      "AI can propose categories, but it cannot certify that a boundary is defensible or that a translation definitely belongs to one Newmark orientation. Those judgements require comparison with the source talk, the subtitle, the codebook and, where necessary, a second reader.",
    footerCredit: "Anonymous course project · 2026 · {count}-talk corpus",
    backTop: "Back to top",
  },
  zh: {
    title: "一秒破冰！— TED 开场语料库",
    metaDescription:
      "一个研究 TED 开场策略，以及中文字幕在语义翻译与交际翻译之间取舍的双语语料库。",
    skip: "跳转至内容",
    navLabel: "主导航",
    navOverview: "概览",
    navCorpus: "语料库",
    navInsights: "图表洞察",
    navReport: "学习报告",
    navMethod: "方法与来源",
    navCodebook: "编码手册",
    navAiUse: "AI 使用说明",
    languageLabel: "语言",
    prototype: "{count} 场演讲",
    wordmark: "一秒破冰！",
    heroTitleHtml: "一秒破冰！",
    heroEyebrow: "双语开场语料库",
    heroIntro:
      "TED 演讲者如何把观众带入演讲——简体中文字幕又如何将这一开场传递给另一群观众。",
    explore: "探索开场白",
    readReport: "阅读学习报告",
    openingQuestion: "开场提问",
    samplerLabel: "交互式开场示例",
    samplerTitle: "三种开场方式",
    samplerMeta: "互动示例",
    samplerHint: "选择一种开场方式进行比较",
    tedTalk: "TED 演讲",
    samplePosition: "第 {index} 个 / 共 3 个",
    sampleStrategy: "开场策略",
    sampleTranslation: "翻译策略",
    sheetNoteOne: "用一个问题搭起开场框架",
    sheetNoteTwo: "中文字幕保留了提问，并点明“我们看待世界的方式”",
    photoNote: "TED 演讲图片 · 均链接至原页",
    ledgerLabel: "原型语料概况",
    ledgerTalks: "场演讲，具有对齐的双语开场",
    ledgerExamples: "个开场示例，每场演讲一个",
    ledgerStrategies: "当前方案中的开场策略",
    ledgerTranslations: "纽马克翻译取向",
    briefIndex: "研究框架",
    briefTitle: "演讲者用什么抓住听众？字幕翻译又在侧重什么？",
    briefBody:
      "本研究从 TED 演讲中提取完整开场片段（单句或紧密相连的双句），一边拆解演讲者制造吸引力的开场策略，一边借助纽马克的翻译理论，观察中文字幕在“忠实原貌”与“传递感染力”之间的取舍。",
    workingQuestions: "研究问题",
    questionOne: "TED 演讲者会用哪些策略开场？",
    questionTwo: "中文字幕在什么时候更偏向语义翻译，什么时候更偏向交际翻译？",
    questionThree: "不同的开场策略会搭配哪一种翻译取向？",
    corpusEyebrow: "语料探索",
    corpusTitle: "一段开场白，\n一个案例。",
    corpusIntro:
      "同时搜索中英文，按开场策略或翻译取向筛选，并可打开 TED 原始页面查看语境。",
    filterLabel: "语料筛选",
    filterTitle: "筛选开场示例",
    reset: "重置",
    searchLabel: "搜索英文或中文",
    searchPlaceholder: "试试搜索“data”或“新闻”",
    strategyLabel: "分类 / 开场策略",
    translationLabel: "翻译策略",
    topicLabel: "主题标签",
    humanCheckedLabel: "人工核验",
    clearFilters: "清除筛选条件",
    allStrategies: "全部开场策略",
    allTranslations: "全部翻译策略",
    allTopics: "全部主题",
    allHumanChecked: "全部核验状态",
    humanCheckedYes: "已人工核验",
    humanCheckedNo: "仅自动初判",
    activeSearch: "搜索：“{value}”",
    activeTopic: "主题：{value}",
    activeHumanCheck: "核验状态：{value}",
    removeFilter: "移除筛选条件：{value}",
    resultSummary:
      "显示 {shown} / {examples} 个开场示例 · 共 {talks} 场演讲",
    noResultsTitle: "没有开场示例符合这组筛选条件。",
    noResultsBody: "请扩大搜索范围、移除一项筛选条件，或重置示例。",
    resetFilters: "重置筛选条件",
    loadMore: "再显示 {count} 个开场案例",
    unitOne: "1 条开场字幕",
    unitMany: "{count} 条相连的开场字幕",
    entryStats: "{words} 个英文单词 · {chars} 个汉字",
    viewSource: "查看 TED 原文",
    heatmapCorner: "开场策略",
    translationLegend: "翻译策略图例",
    flowSource: "开场策略",
    flowTarget: "翻译策略",
    scatterAria: "比较英文开场词数与简体中文字数的散点图。",
    axisWords: "开场示例中的英文词数",
    axisChars: "中文字符数",
    pointAria:
      "{speaker}：{words} 个英文单词，{chars} 个汉字。{translation}。",
    pointStats: "{words} 个英文单词 → {chars} 个汉字 · {translation}",
    chartBarAria: "{strategy}：{count} 场演讲。选择后可筛选语料。",
    chartCellAria: "{strategy}，{translation}：{count} 个开场示例。",
    openSource: "打开 TED 原文",
    insightsEyebrow: "交互式图表洞察",
    insightsTitle: "开场策略与翻译选择在哪里交汇？",
    insightsIntro:
      "选择柱状图、热力图单元格或流向路径即可筛选语料。三种视图均使用相同的 {count} 个开场示例。",
    openingChartTitle: "演讲怎样开场",
    openingChartDesc: "当前语料中最常见的开场策略是什么？",
    openingSortLabel: "分类排序",
    sortByCount: "按出现次数",
    sortByLabel: "按字母顺序",
    heatmapTitle: "开场策略 × 翻译策略",
    heatmapDesc: "每种开场策略如何在语义翻译与交际翻译之间分布？",
    flowTitle: "开场如何流向翻译选择",
    flowDesc:
      "在筛选后的语料中，开场策略与两种翻译取向如何连接？",
    mixCases: "个案例",
    selectedOpening: "这条路径对应的开场",
    selectionEmpty:
      "在左侧选择一条流向、开场策略或翻译方向，对应的开场会出现在这里。",
    insightFilterLabel: "筛选全部图表",
    insightCategoryLabel: "分类",
    insightTableTitle: "匹配的开场案例",
    insightTableSummary: "显示 {shown} / {total} 个匹配案例",
    openFilteredCorpus: "打开筛选后的语料库",
    exportFilteredCsv: "下载筛选结果 CSV",
    checkedBadge: "已人工核验",
    uncheckedBadge: "仅自动初判",
    tableSpeaker: "演讲者",
    tableOpening: "开场白",
    tableCategory: "分类",
    tableTranslation: "翻译",
    tableReview: "核验",
    reportEyebrow: "学习报告",
    reportTitle: "更短的切分单位带来了什么变化",
    reportDeck:
      "简要说明修订后的研究单位、开场类别，以及纽马克的两种翻译取向。",
    reportHeadingOne: "为什么每场演讲只保留一个开场示例",
    reportParagraphOne:
      "早期的四行窗口虽然让边界保持一致，却常把同一个修辞动作拆成碎片。修订后的设计在一条字幕能够独立成立时保留一条，只有两条分开后难以理解时才加入第二条。这样一来，研究单位更接近读者真正会讨论的一个完整示例。",
    reportParagraphTwo:
      "每个示例都会记录一种主导的开场策略。个人叙事结合了故事、生活经历和自我介绍；数据引入以数字、规模或可量化的事实开头；共识从听众已经认可的前提出发；名人名言则借助另一个广为人知的声音展开；反差论断指刻意挑战预期的强有力陈述。这些类别原则上并不互斥，但为了便于比较，只记录一种主要动作。",
    reportQuote:
      "“翻译并不是对开场的复制，而是为了让同一个开场动作在中文听众中奏效而进行的又一次尝试。”",
    reportHeadingTwo: "语义翻译与交际翻译",
    reportParagraphThree:
      "根据彼得·纽马克的观点，语义翻译更贴近源文本的语境含义和形式，而交际翻译则致力于为目标读者营造自然的效果。字幕通常兼顾两者。因此，这个原型记录的是每个开场的主要取向，而不是断言每个词都只属于其中一类。",
    reportParagraphFour:
      "扩展后的语料库包含 {count} 个开场示例。原有 20 个经过人工整理的案例保留人工标签；其余条目采用规则透明但仍需继续复核的自动初判。因此，这些类别数量反映的是当前工作状态，而不是关于 TED 字幕的最终结论。",
    reportHeadingThree: "AI 帮了什么忙，又有哪些事情不能替人决定",
    reportParagraphFive:
      "人工智能协助解析平行语料库、整理一行或两行的开场单位，并提出初步分类。它无法自行判断某个类别是否合理，也无法判断某项翻译是否以语义翻译为主。研究者仍需核对边界、比较两种语言并修订标签。这些决定都会作为项目过程的一部分保留下来。",
    reportTitleNew: "一秒破冰！从吸引注意到字幕选择",
    reportDeckNew:
      "一个双语语料库如何让 TED 开场动作变得可见，并追问中文字幕保留、调整或重建了什么。",
    reportOriginTitle: "缘起",
    reportOriginBody:
      "TED 演讲者从第一句话开始就在争取听众的注意。我想知道他们在开场几秒里做了什么，也想知道中文字幕是保留、调整还是重新创造了这种效果。",
    reportBackgroundTitle: "背景",
    reportBackgroundBody:
      "平行字幕语料适合广泛的翻译研究，但完整转写文本不便于集中观察反复出现的开场动作。纽马克的语义翻译与交际翻译，为比较“贴近原文”与“关注目标读者反应”提供了清晰框架。",
    reportGapTitle: "研究空白",
    reportGapBody:
      "现有字幕检索工具多以普通句对为单位，较少按修辞功能组织内容。本项目建立了一座专门针对开场的桥梁：每个案例同时连接演讲者的第一个动作、中文字幕、翻译取向和 TED 原演讲。",
    reportQuestionsTitle: "研究问题",
    reportQuestionsBody:
      "TED 演讲中反复出现哪些开场策略？语义翻译和交际翻译如何分布在这些策略之间？当中文开场发生改变时，被重新创造的是什么效果？",
    reportMethodTitle: "方法",
    reportMethodBody:
      "本研究使用 OPUS TED2013 v1.1。共检查 1,124 个演讲区块，其中 1,113 个具有可用的对齐双语字幕，另有 11 个没有字幕文本的音乐或表演区块被排除。每场演讲构成一个开场案例。当前编码方案包含 13 类开场策略，以及纽马克的两种翻译取向。前 20 个案例保留已复核标签，其余标签均标记为可复现的规则初判；另提供固定随机种子的 50 条复核样本。",
    reportAnalysisTitle: "分析",
    reportAnalysisBody:
      "“How the talks begin”展示开场动作的分布：直接论点最多，在 1,113 个案例中占 664 个，其次是个人叙事 128 个、提问 89 个。“Opening strategy × translation strategy”展示每种开场动作在语义翻译和交际翻译之间的分布。“From opening move to translation”则把相同案例画成流向，让语义翻译的集中程度更直观：当前初判中有 874 个语义翻译案例和 239 个交际翻译案例。这些数字应被理解为语料证据，而不是对全部 TED 字幕的最终定论。",
    reportConclusionTitle: "结论",
    reportConclusionBody:
      "本项目把 1,113 条双语开场片段转化为可搜索、可比较的语料与可视化网站。它显示，开场动作可以被系统比较；字幕也常常在保留命题的同时，改变把这种效果传递给中文观众的表达方式。共享筛选让这些解释始终能够回到具体案例。",
    reportReflectionTitle: "反思",
    reportReflectionBody:
      "最困难的部分不是搭建界面，而是让分析单位、分类和证据保持一致。AI 可以帮助抽取数据、起草代码并提出初判，却无法判断类别边界是否合理，也无法最终确认某项翻译是否真正保留了开场效果。下一步应完成固定样本的人工复核，并邀请第二位编码者比较结果。",
    methodEyebrow: "方法与来源",
    methodTitle: "{count} 场演讲，{count} 个完整的开场案例。",
    methodSampleTitle: "样本",
    methodSampleBody:
      "语料库收录了本地 OPUS TED2013 发布包中的 {count} 场英语 TED 演讲。原始文件共有 1,124 个演讲区块，其中 11 个音乐或表演区块没有可用字幕，因此未纳入开场分析。",
    methodUnitTitle: "分析单位",
    methodUnitBody:
      "每个条目是一个开场案例，由一行字幕组成；如果第二行对理解第一行必不可少，就保留两行相邻字幕。",
    methodCodingTitle: "编码方法",
    methodCodingBody:
      "原有 20 个案例保留人工标签，其余案例根据英文开场线索和英中字幕的结构差异进行规则化初判。每个案例记录一种主导的开场策略和一种纽马克翻译取向，但自动标签仍需继续人工复核。",
    methodSourceTitle: "来源与限制",
    methodSourceBody:
      "数据来自 OPUS TED2013 v1.1，原始语料由 CASMACAT 和 WIT3 提供。该历史语料不含字幕时间码；自动生成的类别和翻译策略仍属于初判结果，需要回到原演讲继续复核。",
    methodFieldsTitle: "规定数据字段",
    methodFieldsBody:
      "每一条记录都提供 source_text、target_text、source、category 和 human_checked，并保留网站使用的开场专属字段。每条 source 都包含语料版本、TED 链接与收集日期。",
    methodReviewTitle: "复核方案",
    methodReviewBody:
      "原有 20 个案例保留已复核标签。另外发布一个固定随机种子的 50 条样本，供直接对照 TED 原始页面；只有研究者明确确认过的条目才标记为 human_checked=yes。",
    methodLogTitle: "编码手册修改",
    methodLogBody:
      "编码单位由四行窗口缩短为一个完整字幕行，或两条紧密关联的字幕；同时把问候开场与观众互动独立出来，避免把社交性开场和直接请求强行归入提问或论点。",
    downloadJson: "下载完整语料 JSON",
    downloadCsv: "下载标注数据 CSV 文件",
    downloadReview: "下载 50 条人工复核样本",
    visitOpus: "访问 OPUS 语料库记录",
    codebookEyebrow: "分类方案",
    aiUseEyebrow: "AI 使用说明",
    aiUseTitle: "AI 如何使用",
    aiUseIntro:
      "本说明记录 AI 代理与研究者之间的分工。AI 为工作提供支持，但不能代替核对语料、解释翻译选择以及提交项目等责任。",
    aiToolsTitle: "工具与模型",
    aiToolsBody:
      "基于 GPT-5 的 OpenAI Codex 桌面代理。界面没有显示更具体的模型快照。没有使用其他机器翻译系统生成语料条目。",
    aiTasksTitle: "要求 AI 完成的工作",
    aiTasksBody:
      "AI 解析本地 OPUS 文件、生成 JSON 与 CSV 数据、起草静态网站和交互图表、提出初步分类、起草界面文案，并协助对照项目说明检查网站。",
    aiHumanTitle: "研究者核对的内容",
    aiHumanBody:
      "研究者选择主题与翻译框架，检查网站的视觉和交互要求，提出分类与展示方式修改，并核对已发布网站。较早复核的起始样本标记为 human_checked=yes；新抽取的案例在复核者直接确认前保持为 no。",
    aiPromptsTitle: "有效的提示词",
    aiPromptsBody:
      "“请从本地 OPUS 文件构建双语 TED 开场语料库，每场演讲对应一个可追溯的开场案例，并提供 JSON 和 CSV 下载。”以及：“请对照项目说明审查网站，找出所有缺失的数据字段、报告章节和可视化要求。”",
    aiErrorTitle: "AI 的一次错误与修正",
    aiErrorBody:
      "最初的桑基图把固定线宽乘以案例数量。语料增长到 1,113 条后，最大路径远超图表范围，所有色带挤在一起。这个问题在渲染页面时被发现，随后图表改用按画布缩放的布局，并加入完整标签与聚焦交互。",
    aiLimitTitle: "仍需人工判断的部分",
    aiLimitBody:
      "AI 可以提出分类，却不能证明类别边界一定合理，也不能最终确认某项翻译肯定属于某一种纽马克取向。这些判断必须结合原演讲、字幕、编码手册，并在需要时由第二位读者复核。",
    footerCredit: "匿名课程项目 · 2026 · {count} 场演讲语料库",
    backTop: "返回顶部",
  },
};

const state = {
  entries: [],
  meta: {},
  language: "en",
  search: "",
  searchFromChart: false,
  strategy: "",
  translation: "",
  topic: "",
  humanChecked: "",
  openingSort: "count",
  tableSortKey: "",
  tableSortDirection: 1,
  selectedEntryId: "",
  heroSampleStrategy: "question",
  visibleCount: 48,
};

const elements = {
  search: document.querySelector("#corpus-search"),
  strategy: document.querySelector("#strategy-filter"),
  translation: document.querySelector("#translation-filter"),
  topic: document.querySelector("#topic-filter"),
  humanChecked: document.querySelector("#human-check-filter"),
  openingSort: document.querySelector("#opening-sort"),
  insightStrategy: document.querySelector("#insight-category-filter"),
  insightTranslation: document.querySelector("#insight-translation-filter"),
  insightTopic: document.querySelector("#insight-topic-filter"),
  insightHumanChecked: document.querySelector("#insight-human-filter"),
  insightReset: document.querySelector("#reset-insights"),
  insightTableBody: document.querySelector("#insight-table-body"),
  insightTableCount: document.querySelector("#insight-table-count"),
  openFilteredCorpus: document.querySelector("#open-filtered-corpus"),
  exportFilteredCsv: document.querySelector("#export-filtered-csv"),
  tableSortButtons: document.querySelectorAll("[data-table-sort]"),
  resultCount: document.querySelector("#result-count"),
  activeFilters: document.querySelector("#active-filters"),
  clearActive: document.querySelector("#clear-active"),
  reset: document.querySelector("#reset-filters"),
  loadMore: document.querySelector("#load-more"),
  entryList: document.querySelector("#entry-list"),
  openingChart: document.querySelector("#opening-chart"),
  heatmap: document.querySelector("#heatmap"),
  flow: document.querySelector("#strategy-flow"),
  flowLegend: document.querySelector("#flow-legend"),
  flowTooltip: document.querySelector("#flow-tooltip"),
  selectionEmpty: document.querySelector(".selection-empty"),
  selectionContent: document.querySelector("#selection-content"),
  languageButtons: document.querySelectorAll("[data-language]"),
  viewLinks: document.querySelectorAll("[data-view-link]"),
  viewPanels: document.querySelectorAll("[data-view-panel]"),
  heroTabs: document.querySelector("#hero-sample-tabs"),
  heroSampleEn: document.querySelector("#hero-sample-en"),
  heroSampleZh: document.querySelector("#hero-sample-zh"),
  heroSampleSource: document.querySelector("#hero-sample-source"),
  heroSampleStrategy: document.querySelector("#hero-sample-strategy"),
  heroSampleTranslation: document.querySelector("#hero-sample-translation"),
  heroSamplePosition: document.querySelector("#hero-sample-position"),
  heroFeatureLink: document.querySelector("#hero-feature-link"),
  heroFeatureImage: document.querySelector("#hero-feature-image"),
  heroPhotoKicker: document.querySelector("#hero-photo-kicker"),
  heroPhotoCaption: document.querySelector("#hero-photo-caption"),
};

function t(key, variables = {}) {
  let text = UI_TEXT[state.language][key] || UI_TEXT.en[key] || key;
  for (const [name, value] of Object.entries(variables)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function label(group, value) {
  const labels = LABELS[state.language][group];
  return labels[value] || LABELS.en[group][value] || value.replaceAll("_", " ");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightedText(value, query) {
  const safeText = escapeHtml(value);
  if (!query.trim()) return safeText;
  const safeQuery = escapeRegExp(escapeHtml(query.trim()));
  return safeText.replace(new RegExp(`(${safeQuery})`, "gi"), "<mark>$1</mark>");
}

function uniqueSorted(values, group = null) {
  return [...new Set(values)].sort((a, b) => {
    if (!group) return String(a).localeCompare(String(b), state.language);
    return label(group, a).localeCompare(label(group, b), state.language);
  });
}

function populateSelect(select, values, allLabel, labelGroup = null) {
  select.innerHTML = "";
  const all = document.createElement("option");
  all.value = "";
  all.textContent = allLabel;
  select.append(all);

  for (const value of uniqueSorted(values, labelGroup)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = labelGroup ? label(labelGroup, value) : value;
    select.append(option);
  }
}

function refreshSelectOptions() {
  const categories = state.entries.map((entry) => entry.category);
  for (const select of [elements.strategy, elements.insightStrategy]) {
    if (!select) continue;
    populateSelect(select, categories, t("allStrategies"), "strategy");
    select.value = state.strategy;
  }
  for (const select of [elements.translation, elements.insightTranslation]) {
    if (!select) continue;
    populateSelect(
      select,
      state.entries.map((entry) => entry.translation_strategy),
      t("allTranslations"),
      "translation",
    );
    select.value = state.translation;
  }
  for (const select of [elements.topic, elements.insightTopic]) {
    if (!select) continue;
    populateSelect(
      select,
      state.entries.map((entry) => entry.primary_tag),
      t("allTopics"),
    );
    select.value = state.topic;
  }
  for (const select of [elements.humanChecked, elements.insightHumanChecked]) {
    if (!select) continue;
    populateSelect(
      select,
      ["yes", "no"],
      t("allHumanChecked"),
      "humanChecked",
    );
    select.value = state.humanChecked;
  }
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function setHtml(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.innerHTML = value;
}

function applyStaticCopy() {
  const count = Number(
    state.meta.talk_count || state.entries.length,
  ).toLocaleString(state.language === "zh" ? "zh-CN" : "en");
  const selectors = {
    ".skip-link": "skip",
    ".site-header nav a:nth-child(1)": "navOverview",
    ".site-header nav a:nth-child(2)": "navCorpus",
    ".site-header nav a:nth-child(3)": "navInsights",
    ".site-header nav a:nth-child(4)": "navReport",
    ".site-header nav a:nth-child(5)": "navMethod",
    ".site-header nav a:nth-child(6)": "navCodebook",
    ".site-header nav a:nth-child(7)": "navAiUse",
    ".prototype-tag": "prototype",
    ".site-footer p:first-child": "wordmark",
    ".hero .eyebrow": "heroEyebrow",
    ".hero-intro": "heroIntro",
    ".hero-actions .button": "explore",
    ".hero-actions .text-link": "readReport",
    ".sampler-title": "samplerTitle",
    ".sheet-notes span:nth-child(1) small": "sampleStrategy",
    ".sheet-notes span:nth-child(2) small": "sampleTranslation",
    ".photo-note": "photoNote",
    ".hero-ledger div:nth-child(1) span": "ledgerTalks",
    ".hero-ledger div:nth-child(2) span": "ledgerExamples",
    ".hero-ledger div:nth-child(3) span": "ledgerStrategies",
    ".hero-ledger div:nth-child(4) span": "ledgerTranslations",
    ".section-index": "briefIndex",
    ".brief-copy h2": "briefTitle",
    ".brief-copy > p": "briefBody",
    ".research-note-label": "workingQuestions",
    ".research-note li:nth-child(1)": "questionOne",
    ".research-note li:nth-child(2)": "questionTwo",
    ".research-note li:nth-child(3)": "questionThree",
    ".corpus-section .section-heading .eyebrow": "corpusEyebrow",
    "#corpus-title": "corpusTitle",
    ".corpus-section .section-heading > p:last-child": "corpusIntro",
    ".filter-heading h3": "filterTitle",
    "#reset-filters": "reset",
    ".search-field > span": "searchLabel",
    ".select-field:nth-of-type(2) > span": "strategyLabel",
    ".select-field:nth-of-type(3) > span": "translationLabel",
    ".select-field:nth-of-type(4) > span": "topicLabel",
    "label[for='human-check-filter'] > span": "humanCheckedLabel",
    "#clear-active span": "clearFilters",
    ".insights-section .section-heading .eyebrow": "insightsEyebrow",
    "#insights-title": "insightsTitle",
    ".insights-section .section-heading > p:last-child": "insightsIntro",
    "#opening-chart-title": "openingChartTitle",
    ".chart-block-opening header p": "openingChartDesc",
    "#heatmap-title": "heatmapTitle",
    ".chart-block-heatmap header p": "heatmapDesc",
    "#flow-title": "flowTitle",
    ".chart-block-flow header p": "flowDesc",
    ".chart-control > span": "openingSortLabel",
    ".selection-card-label": "selectedOpening",
    ".selection-empty": "selectionEmpty",
    ".insight-filter-bar label[for='insight-category-filter'] > span":
      "insightCategoryLabel",
    ".insight-filter-bar label[for='insight-translation-filter'] > span":
      "translationLabel",
    ".insight-filter-bar label[for='insight-topic-filter'] > span":
      "topicLabel",
    ".insight-filter-bar label[for='insight-human-filter'] > span":
      "humanCheckedLabel",
    "#reset-insights": "reset",
    "#insight-table-title": "insightTableTitle",
    "#open-filtered-corpus": "openFilteredCorpus",
    "#export-filtered-csv": "exportFilteredCsv",
    ".insight-table th:nth-child(1) button": "tableSpeaker",
    ".insight-table th:nth-child(2) button": "tableOpening",
    ".insight-table th:nth-child(3) button": "tableCategory",
    ".insight-table th:nth-child(4) button": "tableTranslation",
    ".insight-table th:nth-child(5) button": "tableReview",
    ".report-heading .eyebrow": "reportEyebrow",
    ".method-section .section-heading .eyebrow": "methodEyebrow",
    "#method-title": "methodTitle",
    ".method-grid article:nth-child(1) h3": "methodSampleTitle",
    ".method-grid article:nth-child(1) p": "methodSampleBody",
    ".method-grid article:nth-child(2) h3": "methodUnitTitle",
    ".method-grid article:nth-child(2) p": "methodUnitBody",
    ".method-grid article:nth-child(3) h3": "methodCodingTitle",
    ".method-grid article:nth-child(3) p": "methodCodingBody",
    ".method-grid article:nth-child(4) h3": "methodSourceTitle",
    ".method-grid article:nth-child(4) p": "methodSourceBody",
    ".source-actions .button": "downloadJson",
    ".source-actions .text-link:nth-child(2)": "downloadCsv",
    ".source-actions .text-link:nth-child(3)": "downloadReview",
    ".source-actions .text-link:nth-child(4)": "visitOpus",
    ".site-footer p:nth-child(2)": "footerCredit",
    ".site-footer a": "backTop",
  };

  for (const [selector, key] of Object.entries(selectors)) {
    setText(selector, t(key, { count }));
  }
  for (const node of document.querySelectorAll("[data-i18n]")) {
    node.textContent = t(node.dataset.i18n, { count });
  }

  setHtml(".wordmark", t("wordmark"));
  setHtml(".hero h1", t("heroTitleHtml"));
  const ledgerValues = document.querySelectorAll(".hero-ledger strong");
  if (ledgerValues.length === 4) {
    ledgerValues[0].textContent = count;
    ledgerValues[1].textContent = count;
    ledgerValues[2].textContent = new Set(
      state.entries.map((entry) => entry.category),
    ).size;
    ledgerValues[3].textContent = "2";
  }
  const filterPanel = document.querySelector(".filter-panel");
  if (filterPanel) filterPanel.setAttribute("aria-label", t("filterLabel"));
  const nav = document.querySelector(".site-header nav");
  if (nav) nav.setAttribute("aria-label", t("navLabel"));
  const ledger = document.querySelector(".hero-ledger");
  if (ledger) ledger.setAttribute("aria-label", t("ledgerLabel"));
  if (elements.heroTabs) {
    elements.heroTabs.setAttribute("aria-label", t("samplerLabel"));
  }
  const wordmark = document.querySelector(".wordmark");
  if (wordmark) wordmark.setAttribute("aria-label", t("wordmark"));
  const languageSwitch = document.querySelector(".language-switch");
  if (languageSwitch) {
    languageSwitch.setAttribute("aria-label", t("languageLabel"));
  }
  const insightFilters = document.querySelector(".insight-filter-bar");
  if (insightFilters) {
    insightFilters.setAttribute("aria-label", t("insightFilterLabel"));
  }
  if (elements.openingSort) {
    elements.openingSort.options[0].textContent = t("sortByCount");
    elements.openingSort.options[1].textContent = t("sortByLabel");
  }
  const sheetNoteTwo = document.querySelector(
    ".sheet-notes span:nth-child(2)",
  );
  if (sheetNoteTwo) {
    sheetNoteTwo.lang = state.language === "zh" ? "zh-CN" : "en";
  }
  if (elements.search) elements.search.placeholder = t("searchPlaceholder");

  document.documentElement.lang = state.language === "zh" ? "zh-CN" : "en";
  document.title = t("title", { count });
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.content = t("metaDescription", { count });
  }

  for (const button of elements.languageButtons) {
    button.setAttribute(
      "aria-pressed",
      button.dataset.language === state.language ? "true" : "false",
    );
  }
}

const PAGE_VIEW = document.body.dataset.page || "overview";
const PAGE_FILES = {
  overview: "index.html",
  corpus: "corpus.html",
  insights: "insights.html",
  report: "report.html",
  method: "method.html",
  codebook: "codebook.html",
  "ai-use": "ai-use.html",
};

function redirectLegacyView() {
  const params = new URLSearchParams(window.location.search);
  const hashView = window.location.hash.replace(/^#/, "");
  const requested = params.get("view") || hashView;
  if (
    PAGE_VIEW !== "overview" ||
    !PAGE_FILES[requested] ||
    requested === "overview"
  ) {
    return;
  }

  params.delete("view");
  const query = params.toString();
  window.location.replace(
    `${PAGE_FILES[requested]}${query ? `?${query}` : ""}`,
  );
}

function navigateToView(view) {
  const target = PAGE_FILES[view] || PAGE_FILES.overview;
  const params = new URLSearchParams();
  if (state.search.trim()) params.set("q", state.search.trim());
  if (state.strategy) params.set("category", state.strategy);
  if (state.translation) params.set("translation", state.translation);
  if (state.topic) params.set("topic", state.topic);
  if (state.humanChecked) params.set("checked", state.humanChecked);
  if (state.openingSort === "label") params.set("sort", "label");
  const query = params.toString();
  window.location.assign(`${target}${query ? `?${query}` : ""}`);
}

function setupViewNavigation() {
  for (const link of elements.viewLinks) {
    if (link.dataset.viewLink === PAGE_VIEW) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function setupControls() {
  refreshSelectOptions();

  if (elements.search) {
    elements.search.addEventListener("input", (event) => {
      state.search = event.target.value;
      state.searchFromChart = false;
      state.visibleCount = 48;
      update();
    });
  }

  for (const button of elements.tableSortButtons) {
    button.addEventListener("click", () => {
      const key = button.dataset.tableSort;
      if (state.tableSortKey === key) {
        state.tableSortDirection *= -1;
      } else {
        state.tableSortKey = key;
        state.tableSortDirection = 1;
      }
      renderInsightTable();
    });
  }

  if (elements.exportFilteredCsv) {
    elements.exportFilteredCsv.addEventListener("click", downloadFilteredCsv);
  }

  for (const select of [elements.strategy, elements.insightStrategy]) {
    if (!select) continue;
    select.addEventListener("change", (event) => {
      if (state.searchFromChart) {
        state.search = "";
        state.searchFromChart = false;
        if (elements.search) elements.search.value = "";
      }
      state.strategy = event.target.value;
      state.visibleCount = 48;
      if (elements.strategy) elements.strategy.value = state.strategy;
      if (elements.insightStrategy) {
        elements.insightStrategy.value = state.strategy;
      }
      update();
    });
  }

  for (const select of [elements.translation, elements.insightTranslation]) {
    if (!select) continue;
    select.addEventListener("change", (event) => {
      if (state.searchFromChart) {
        state.search = "";
        state.searchFromChart = false;
        if (elements.search) elements.search.value = "";
      }
      state.translation = event.target.value;
      state.visibleCount = 48;
      if (elements.translation) elements.translation.value = state.translation;
      if (elements.insightTranslation) {
        elements.insightTranslation.value = state.translation;
      }
      update();
    });
  }

  for (const select of [elements.topic, elements.insightTopic]) {
    if (!select) continue;
    select.addEventListener("change", (event) => {
      if (state.searchFromChart) {
        state.search = "";
        state.searchFromChart = false;
        if (elements.search) elements.search.value = "";
      }
      state.topic = event.target.value;
      state.visibleCount = 48;
      if (elements.topic) elements.topic.value = state.topic;
      if (elements.insightTopic) elements.insightTopic.value = state.topic;
      update();
    });
  }

  for (const select of [elements.humanChecked, elements.insightHumanChecked]) {
    if (!select) continue;
    select.addEventListener("change", (event) => {
      if (state.searchFromChart) {
        state.search = "";
        state.searchFromChart = false;
        if (elements.search) elements.search.value = "";
      }
      state.humanChecked = event.target.value;
      state.visibleCount = 48;
      if (elements.humanChecked) {
        elements.humanChecked.value = state.humanChecked;
      }
      if (elements.insightHumanChecked) {
        elements.insightHumanChecked.value = state.humanChecked;
      }
      update();
    });
  }

  if (elements.openingSort) {
    elements.openingSort.value = state.openingSort;
    elements.openingSort.addEventListener("change", (event) => {
      state.openingSort = event.target.value;
      update();
    });
  }

  if (elements.clearActive) {
    elements.clearActive.addEventListener("click", resetFilters);
  }
  if (elements.reset) elements.reset.addEventListener("click", resetFilters);
  if (elements.insightReset) {
    elements.insightReset.addEventListener("click", resetFilters);
  }

  if (elements.loadMore) {
    elements.loadMore.addEventListener("click", () => {
      state.visibleCount += 48;
      renderResults();
      elements.loadMore.focus();
    });
  }

  for (const button of elements.languageButtons) {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  }
}

function setLanguage(language) {
  if (!["en", "zh"].includes(language) || state.language === language) return;
  if (state.searchFromChart) {
    state.search = "";
    state.searchFromChart = false;
    if (elements.search) elements.search.value = "";
  }
  state.language = language;
  applyStaticCopy();
  if (elements.strategy || elements.insightStrategy) refreshSelectOptions();
  update();
  document.dispatchEvent(
    new CustomEvent("languagechange", { detail: { language } }),
  );
}

function resetFilters() {
  state.search = "";
  state.searchFromChart = false;
  state.strategy = "";
  state.translation = "";
  state.topic = "";
  state.humanChecked = "";
  state.openingSort = "count";
  state.tableSortKey = "";
  state.tableSortDirection = 1;
  state.visibleCount = 48;
  if (elements.search) elements.search.value = "";
  if (elements.strategy) elements.strategy.value = "";
  if (elements.translation) elements.translation.value = "";
  if (elements.topic) elements.topic.value = "";
  if (elements.humanChecked) elements.humanChecked.value = "";
  if (elements.insightStrategy) elements.insightStrategy.value = "";
  if (elements.insightTranslation) elements.insightTranslation.value = "";
  if (elements.insightTopic) elements.insightTopic.value = "";
  if (elements.insightHumanChecked) {
    elements.insightHumanChecked.value = "";
  }
  if (elements.openingSort) elements.openingSort.value = state.openingSort;
  update();
}

function restoreFromUrl() {
  const params = new URLSearchParams(window.location.search);
  state.language = "en";
  state.search = params.get("q") || "";
  state.searchFromChart = false;
  state.strategy = params.get("category") || params.get("strategy") || "";
  state.translation = params.get("translation") || "";
  state.topic = params.get("topic") || "";
  state.humanChecked = params.get("checked") || "";
  state.openingSort = params.get("sort") === "label" ? "label" : "count";
}

function normalizeFilters() {
  const strategies = new Set(
    state.entries.map((entry) => entry.category),
  );
  const translations = new Set(
    state.entries.map((entry) => entry.translation_strategy),
  );
  const topics = new Set(state.entries.map((entry) => entry.primary_tag));

  if (!strategies.has(state.strategy)) state.strategy = "";
  if (!translations.has(state.translation)) state.translation = "";
  if (!topics.has(state.topic)) state.topic = "";
  if (!["yes", "no"].includes(state.humanChecked)) state.humanChecked = "";

  if (elements.search) elements.search.value = state.search;
  if (elements.strategy) elements.strategy.value = state.strategy;
  if (elements.translation) elements.translation.value = state.translation;
  if (elements.topic) elements.topic.value = state.topic;
  if (elements.humanChecked) {
    elements.humanChecked.value = state.humanChecked;
  }
  if (elements.insightStrategy) {
    elements.insightStrategy.value = state.strategy;
  }
  if (elements.insightTranslation) {
    elements.insightTranslation.value = state.translation;
  }
  if (elements.insightTopic) {
    elements.insightTopic.value = state.topic;
  }
  if (elements.insightHumanChecked) {
    elements.insightHumanChecked.value = state.humanChecked;
  }
}

function syncUrl() {
  const params = new URLSearchParams();
  if (state.search.trim()) params.set("q", state.search.trim());
  if (state.strategy) params.set("category", state.strategy);
  if (state.translation) params.set("translation", state.translation);
  if (state.topic) params.set("topic", state.topic);
  if (state.humanChecked) params.set("checked", state.humanChecked);
  if (state.openingSort === "label") params.set("sort", "label");
  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
  window.history.replaceState({}, "", nextUrl);
}

function getFilteredEntries() {
  const query = state.search.trim().toLocaleLowerCase();
  return state.entries.filter((entry) => {
    if (state.strategy && entry.category !== state.strategy) return false;
    if (
      state.translation &&
      entry.translation_strategy !== state.translation
    ) {
      return false;
    }
    if (state.topic && entry.primary_tag !== state.topic) return false;
    if (state.humanChecked && entry.human_checked !== state.humanChecked) {
      return false;
    }
    if (!query) return true;

    return [
      entry.en_text,
      entry.zh_text,
      entry.title,
      entry.speaker,
      entry.primary_tag,
      entry.category,
      label("strategy", entry.category),
      entry.translation_strategy,
      label("translation", entry.translation_strategy),
      label("humanChecked", entry.human_checked),
      ...entry.tags,
      entry.human_checked,
    ]
      .join(" ")
      .toLocaleLowerCase()
      .includes(query);
  });
}

function activeFilterItems() {
  return [
    state.search.trim() && {
      key: "search",
      value: state.search.trim(),
      text: t("activeSearch", { value: state.search.trim() }),
    },
    state.strategy && {
      key: "strategy",
      value: state.strategy,
      text: label("strategy", state.strategy),
    },
    state.translation && {
      key: "translation",
      value: state.translation,
      text: label("translation", state.translation),
    },
    state.topic && {
      key: "topic",
      value: state.topic,
      text: t("activeTopic", { value: state.topic }),
    },
    state.humanChecked && {
      key: "humanChecked",
      value: state.humanChecked,
      text: t("activeHumanCheck", {
        value: label("humanChecked", state.humanChecked),
      }),
    },
  ].filter(Boolean);
}

function renderActiveFilters() {
  if (!elements.activeFilters || !elements.clearActive) return;
  const items = activeFilterItems();
  elements.activeFilters.replaceChildren();
  elements.clearActive.hidden = items.length === 0;

  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.textContent = item.text;
    button.setAttribute("aria-label", t("removeFilter", { value: item.text }));
    button.addEventListener("click", () => {
      if (state.searchFromChart) {
        state.search = "";
        state.searchFromChart = false;
        if (elements.search) elements.search.value = "";
      }
      state[item.key] = "";
      if (item.key === "search") elements.search.value = "";
      if (item.key === "strategy") elements.strategy.value = "";
      if (item.key === "translation") elements.translation.value = "";
      if (item.key === "topic") elements.topic.value = "";
      if (item.key === "humanChecked") {
        if (elements.humanChecked) elements.humanChecked.value = "";
        if (elements.insightHumanChecked) {
          elements.insightHumanChecked.value = "";
        }
      }
      update();
    });
    elements.activeFilters.append(button);
  }
}

function renderLinePair(enText, zhText, index, query) {
  return `
    <div class="line-pair">
      <span class="line-number" aria-hidden="true">${index + 1}</span>
      <div>
        <p class="entry-en" lang="en">${highlightedText(enText, query)}</p>
        <p class="entry-zh" lang="zh-CN">${highlightedText(zhText, query)}</p>
      </div>
    </div>
  `;
}

function renderResults() {
  if (!elements.entryList || !elements.resultCount) return;
  const filtered = getFilteredEntries();
  const talkCount = new Set(filtered.map((entry) => entry.talk_id)).size;
  const shownCount = Math.min(state.visibleCount, filtered.length);
  const locale = state.language === "zh" ? "zh-CN" : "en";
  elements.resultCount.textContent = t("resultSummary", {
    shown: shownCount.toLocaleString(locale),
    examples: filtered.length.toLocaleString(locale),
    talks: talkCount.toLocaleString(locale),
  });
  elements.entryList.replaceChildren();
  if (elements.loadMore) elements.loadMore.hidden = true;

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.innerHTML = `
      <h3>${escapeHtml(t("noResultsTitle"))}</h3>
      <p>${escapeHtml(t("noResultsBody"))}</p>
      <button class="button button-primary" type="button">${escapeHtml(
        t("resetFilters"),
      )}</button>
    `;
    empty.querySelector("button").addEventListener("click", resetFilters);
    elements.entryList.append(empty);
    return;
  }

  const visibleEntries = filtered.slice(0, state.visibleCount);
  for (const entry of visibleEntries) {
    const article = document.createElement("article");
    article.className = "entry-card";
    article.id = entry.entry_id;
    const unitLabel =
      entry.line_count === 1
        ? t("unitOne")
        : t("unitMany", { count: entry.line_count });
    const tags = [
      entry.primary_tag,
      label("strategy", entry.category),
      label("translation", entry.translation_strategy),
      label("humanChecked", entry.human_checked),
    ];
    const linePairs = entry.en_segments
      .map((enText, index) =>
        renderLinePair(
          enText,
          entry.zh_segments[index],
          index,
          state.search,
        ),
      )
      .join("");

    article.innerHTML = `
      <div class="entry-meta">
        <span class="entry-position">${escapeHtml(unitLabel)}</span>
        <p class="entry-speaker">${highlightedText(entry.speaker, state.search)}</p>
        <p class="entry-title">${highlightedText(entry.title, state.search)}</p>
        <div class="entry-tags">
          ${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
        </div>
      </div>
      <div class="entry-text">
        <div class="line-pairs">${linePairs}</div>
        <div class="entry-foot">
          <span>${escapeHtml(
            t("entryStats", {
              words: entry.en_words,
              chars: entry.zh_chars,
            }),
          )}</span>
          <a href="${escapeHtml(entry.talk_url)}" target="_blank" rel="noreferrer">
            ${escapeHtml(t("viewSource"))}
          </a>
        </div>
      </div>
    `;
    elements.entryList.append(article);
  }

  if (elements.loadMore) {
    const remaining = filtered.length - visibleEntries.length;
    elements.loadMore.hidden = remaining <= 0;
    elements.loadMore.textContent = t("loadMore", {
      count: Math.min(48, remaining),
    });
  }
}

function renderInsightTable() {
  if (
    !elements.insightTableBody ||
    !elements.insightTableCount ||
    !elements.openFilteredCorpus
  ) {
    return;
  }

  const entries = getFilteredEntries();
  const sortedEntries = [...entries];
  if (state.tableSortKey) {
    const locale = state.language === "zh" ? "zh-CN" : "en";
    sortedEntries.sort((a, b) => {
      const left =
        state.tableSortKey === "category"
          ? label("strategy", a.category)
          : state.tableSortKey === "translation_strategy"
            ? label("translation", a.translation_strategy)
            : state.tableSortKey === "human_checked"
              ? label("humanChecked", a.human_checked)
              : a[state.tableSortKey] || "";
      const right =
        state.tableSortKey === "category"
          ? label("strategy", b.category)
          : state.tableSortKey === "translation_strategy"
            ? label("translation", b.translation_strategy)
            : state.tableSortKey === "human_checked"
              ? label("humanChecked", b.human_checked)
              : b[state.tableSortKey] || "";
      return (
        String(left).localeCompare(String(right), locale) *
        state.tableSortDirection
      );
    });
  }
  const visible = sortedEntries.slice(0, 12);
  const locale = state.language === "zh" ? "zh-CN" : "en";
  elements.insightTableCount.textContent = t("insightTableSummary", {
    shown: visible.length.toLocaleString(locale),
    total: entries.length.toLocaleString(locale),
  });
  elements.insightTableBody.replaceChildren();

  if (!entries.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.textContent = t("noResultsTitle");
    row.append(cell);
    elements.insightTableBody.append(row);
  } else {
    for (const entry of visible) {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>
          <a href="${escapeHtml(entry.talk_url)}" target="_blank" rel="noreferrer">
            ${escapeHtml(entry.speaker)}
          </a>
        </td>
        <td>${highlightedText(entry.en_text, state.search)}</td>
        <td>${escapeHtml(label("strategy", entry.category))}</td>
        <td>${escapeHtml(
          label("translation", entry.translation_strategy),
        )}</td>
        <td>${escapeHtml(label("humanChecked", entry.human_checked))}</td>
      `;
      elements.insightTableBody.append(row);
    }
  }

  for (const button of elements.tableSortButtons) {
    const isActive = button.dataset.tableSort === state.tableSortKey;
    button.classList.toggle("is-sorted", isActive);
    button.dataset.direction =
      isActive && state.tableSortDirection === -1 ? "desc" : "asc";
    button.closest("th")?.setAttribute(
      "aria-sort",
      isActive
        ? state.tableSortDirection === 1
          ? "ascending"
          : "descending"
        : "none",
    );
  }

  const params = new URLSearchParams();
  if (state.search.trim()) params.set("q", state.search.trim());
  if (state.strategy) params.set("category", state.strategy);
  if (state.translation) params.set("translation", state.translation);
  if (state.topic) params.set("topic", state.topic);
  if (state.humanChecked) params.set("checked", state.humanChecked);
  const query = params.toString();
  elements.openFilteredCorpus.href = `corpus.html${query ? `?${query}` : ""}`;
}

function downloadFilteredCsv() {
  const fields = [
    "entry_id",
    "source_text",
    "target_text",
    "source",
    "category",
    "human_checked",
    "translation_strategy",
    "speaker",
    "title",
    "talk_url",
  ];
  const escapeCsv = (value) =>
    `"${String(value ?? "").replaceAll('"', '""')}"`;
  const lines = [
    fields.join(","),
    ...getFilteredEntries().map((entry) =>
      fields.map((field) => escapeCsv(entry[field])).join(","),
    ),
  ];
  const blob = new Blob([`\ufeff${lines.join("\r\n")}`], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "hooked-filtered-corpus.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function openingStrategyCounts(entries = state.entries) {
  const counts = new Map();
  for (const entry of entries) {
    counts.set(
      entry.category,
      (counts.get(entry.category) || 0) + 1,
    );
  }
  return counts;
}

function renderOpeningChart() {
  if (!elements.openingChart) return;
  const entries = getFilteredEntries();
  const counts = openingStrategyCounts(entries);
  const rows = [...counts.entries()].sort((a, b) => {
    if (state.openingSort === "label") {
      return label("strategy", a[0]).localeCompare(
        label("strategy", b[0]),
        state.language === "zh" ? "zh-CN" : "en",
      );
    }
    return (
      b[1] - a[1] ||
      label("strategy", a[0]).localeCompare(
        label("strategy", b[0]),
        state.language === "zh" ? "zh-CN" : "en",
      )
    );
  });
  const max = Math.max(...rows.map(([, count]) => count));
  elements.openingChart.replaceChildren();

  if (!rows.length) {
    const empty = document.createElement("p");
    empty.className = "chart-empty";
    empty.textContent = t("noResultsTitle");
    elements.openingChart.append(empty);
    return;
  }

  for (const [strategy, count] of rows) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `bar-row${state.strategy === strategy ? " is-active" : ""}`;
    button.setAttribute(
      "aria-pressed",
      state.strategy === strategy ? "true" : "false",
    );
    button.setAttribute(
      "aria-label",
      t("chartBarAria", {
        strategy: label("strategy", strategy),
        count,
      }),
    );
    button.innerHTML = `
      <span class="bar-label">${escapeHtml(label("strategy", strategy))}</span>
      <span class="bar-track" aria-hidden="true">
        <span class="bar-fill" style="width:${(count / max) * 100}%"></span>
      </span>
      <span class="bar-value">${count}</span>
    `;
    button.addEventListener("click", () => {
      state.strategy = state.strategy === strategy ? "" : strategy;
      state.search =
        state.strategy === strategy
          ? label("strategy", strategy)
          : "";
      state.searchFromChart = Boolean(state.search);
      state.visibleCount = 48;
      if (elements.strategy) elements.strategy.value = state.strategy;
      if (elements.insightStrategy) {
        elements.insightStrategy.value = state.strategy;
      }
      update();
    });
    elements.openingChart.append(button);
  }
}

function renderHeatmap() {
  if (!elements.heatmap) return;
  const entries = getFilteredEntries();
  const strategies = uniqueSorted(
    entries.map((entry) => entry.category),
    "strategy",
  );
  const translations = ["semantic", "communicative"];
  const counts = new Map();

  for (const entry of entries) {
    const key = `${entry.category}::${entry.translation_strategy}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const max = Math.max(...counts.values());

  elements.heatmap.style.gridTemplateColumns =
    "minmax(10rem, 1fr) repeat(2, minmax(7rem, 0.7fr))";
  elements.heatmap.replaceChildren();

  if (!strategies.length) {
    const empty = document.createElement("p");
    empty.className = "chart-empty";
    empty.textContent = t("noResultsTitle");
    elements.heatmap.append(empty);
    return;
  }

  const corner = document.createElement("div");
  corner.className = "heatmap-label";
  corner.textContent = t("heatmapCorner");
  elements.heatmap.append(corner);

  for (const translation of translations) {
    const heading = document.createElement("div");
    heading.className = "heatmap-column";
    heading.textContent = label("translation", translation);
    elements.heatmap.append(heading);
  }

  for (const strategy of strategies) {
    const heading = document.createElement("div");
    heading.className = "heatmap-label heatmap-row-label";
    heading.textContent = label("strategy", strategy);
    elements.heatmap.append(heading);

    for (const translation of translations) {
      const count = counts.get(`${strategy}::${translation}`) || 0;
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = `heatmap-cell${count === 0 ? " is-empty" : ""}${
        state.strategy === strategy && state.translation === translation
          ? " is-active"
          : ""
      }`;
      cell.textContent = count || "·";
      cell.style.background =
        count === 0
          ? "transparent"
          : `rgba(49, 87, 200, ${0.08 + (count / max) * 0.72})`;
      cell.setAttribute(
        "aria-label",
        t("chartCellAria", {
          strategy: label("strategy", strategy),
          translation: label("translation", translation),
          count,
        }),
      );
      if (count > 0) {
        cell.addEventListener("click", () => {
          const alreadyActive =
            state.strategy === strategy && state.translation === translation;
          state.strategy = alreadyActive ? "" : strategy;
          state.translation = alreadyActive ? "" : translation;
          state.search = alreadyActive
            ? ""
            : `${label("strategy", strategy)} ${label(
                "translation",
                translation,
              )}`;
          state.searchFromChart = Boolean(state.search);
          state.visibleCount = 48;
          if (elements.strategy) elements.strategy.value = state.strategy;
          if (elements.translation) {
            elements.translation.value = state.translation;
          }
          if (elements.insightStrategy) {
            elements.insightStrategy.value = state.strategy;
          }
          if (elements.insightTranslation) {
            elements.insightTranslation.value = state.translation;
          }
          if (elements.insightHumanChecked) {
            elements.insightHumanChecked.value = state.humanChecked;
          }
          update();
        });
      } else {
        cell.disabled = true;
      }
      elements.heatmap.append(cell);
    }
  }
}

function svgElement(tag, attributes = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, value);
  }
  return node;
}

function chooseFlowExample(strategy = "", translation = "") {
  state.strategy = strategy;
  state.translation = translation;
  state.search = [
    strategy ? label("strategy", strategy) : "",
    translation ? label("translation", translation) : "",
  ]
    .filter(Boolean)
    .join(" ");
  state.searchFromChart = Boolean(state.search);
  state.visibleCount = 48;
  if (elements.strategy) elements.strategy.value = state.strategy;
  if (elements.insightStrategy) {
    elements.insightStrategy.value = state.strategy;
  }
  if (elements.translation) {
    elements.translation.value = state.translation;
  }
  if (elements.insightTranslation) {
    elements.insightTranslation.value = state.translation;
  }
  const match = state.entries.find(
    (entry) =>
      (!strategy || entry.category === strategy) &&
      (!translation || entry.translation_strategy === translation),
  );
  if (match) state.selectedEntryId = match.entry_id;
  update();
}

function renderFlowLegacy() {
  if (!elements.flow) return;

  const strategyCounts = openingStrategyCounts();
  const strategies = [...strategyCounts.keys()].sort(
    (a, b) =>
      strategyCounts.get(b) - strategyCounts.get(a) ||
      label("strategy", a).localeCompare(
        label("strategy", b),
        state.language === "zh" ? "zh-CN" : "en",
      ),
  );
  const translations = ["semantic", "communicative"];
  const links = new Map();
  for (const entry of state.entries) {
    const key = `${entry.category}::${entry.translation_strategy}`;
    links.set(key, (links.get(key) || 0) + 1);
  }

  const width = 760;
  const height = 470;
  const top = 55;
  const leftLabelX = 174;
  const leftNodeX = 190;
  const rightNodeX = 558;
  const rightLabelX = 578;
  const leftNodeHeight = 21;
  const leftGap = 11;
  const targetCenters = { semantic: 158, communicative: 330 };
  const targetCursors = {};
  const targetTotals = Object.fromEntries(
    translations.map((translation) => [
      translation,
      state.entries.filter(
        (entry) => entry.translation_strategy === translation,
      ).length,
    ]),
  );

  for (const translation of translations) {
    targetCursors[translation] =
      targetCenters[translation] - (targetTotals[translation] * 7) / 2;
  }

  const svg = svgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": t("flowTitle"),
  });

  const sourceHeading = svgElement("text", {
    x: leftLabelX,
    y: 24,
    "text-anchor": "end",
    class: "flow-column-title",
  });
  sourceHeading.textContent = t("flowSource");
  svg.append(sourceHeading);

  const targetHeading = svgElement("text", {
    x: rightLabelX,
    y: 24,
    class: "flow-column-title",
  });
  targetHeading.textContent = t("flowTarget");
  svg.append(targetHeading);

  const showFlowTooltip = (event, title, detail) => {
    elements.flowTooltip.hidden = false;
    elements.flowTooltip.innerHTML = `<strong>${escapeHtml(
      title,
    )}</strong><span>${escapeHtml(detail)}</span>`;
    const hostRect = elements.flow.getBoundingClientRect();
    const targetRect = event.currentTarget.getBoundingClientRect();
    elements.flowTooltip.style.left = `${Math.min(
      Math.max(8, targetRect.left - hostRect.left + 12),
      Math.max(8, hostRect.width - 280),
    )}px`;
    elements.flowTooltip.style.top = `${Math.max(
      8,
      targetRect.top - hostRect.top - 58,
    )}px`;
  };

  const hideFlowTooltip = () => {
    elements.flowTooltip.hidden = true;
  };

  strategies.forEach((strategy, index) => {
    const sourceCount = strategyCounts.get(strategy);
    const centerY =
      top + index * (leftNodeHeight + leftGap) + leftNodeHeight / 2;
    let sourceCursor = centerY - (sourceCount * 7) / 2;

    for (const translation of translations) {
      const count = links.get(`${strategy}::${translation}`) || 0;
      if (!count) continue;

      const thickness = count * 7;
      const sourceY = sourceCursor;
      const targetY = targetCursors[translation];
      const midpoint = (leftNodeX + rightNodeX) / 2;
      const isSelected =
        state.strategy === strategy && state.translation === translation;
      const path = svgElement("path", {
        d: `M ${leftNodeX + 10} ${sourceY + thickness / 2} C ${midpoint} ${
          sourceY + thickness / 2
        }, ${midpoint} ${targetY + thickness / 2}, ${rightNodeX} ${
          targetY + thickness / 2
        }`,
        class: `flow-ribbon${isSelected ? " is-selected" : ""}`,
        stroke: TRANSLATION_COLORS[translation],
        "stroke-width": thickness,
        tabindex: "0",
        role: "button",
        "aria-pressed": String(isSelected),
        "aria-label": t("chartCellAria", {
          strategy: label("strategy", strategy),
          translation: label("translation", translation),
          count,
        }),
      });
      const detail = `${label("strategy", strategy)} → ${label(
        "translation",
        translation,
      )}: ${count}`;
      path.addEventListener("mouseenter", (event) =>
        showFlowTooltip(event, t("flowTitle"), detail),
      );
      path.addEventListener("focus", (event) =>
        showFlowTooltip(event, t("flowTitle"), detail),
      );
      path.addEventListener("mouseleave", hideFlowTooltip);
      path.addEventListener("blur", hideFlowTooltip);
      path.addEventListener("click", () =>
        chooseFlowExample(strategy, translation),
      );
      path.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          chooseFlowExample(strategy, translation);
        }
      });
      svg.append(path);

      sourceCursor += thickness;
      targetCursors[translation] += thickness;
    }

    const node = svgElement("g", {
      class: `flow-node${state.strategy === strategy ? " is-selected" : ""}`,
      tabindex: "0",
      role: "button",
      "aria-label": `${label("strategy", strategy)}: ${sourceCount}`,
    });
    node.append(
      svgElement("rect", {
        x: leftNodeX,
        y: centerY - leftNodeHeight / 2,
        width: 10,
        height: leftNodeHeight,
        rx: 2,
        fill: state.strategy === strategy ? "var(--signal)" : "var(--ink)",
      }),
    );
    const text = svgElement("text", {
      x: leftLabelX,
      y: centerY + 4,
      "text-anchor": "end",
      class: "flow-label",
    });
    text.textContent = `${label("strategy", strategy)} · ${sourceCount}`;
    node.append(text);
    node.addEventListener("click", () => chooseFlowExample(strategy, ""));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseFlowExample(strategy, "");
      }
    });
    svg.append(node);
  });

  for (const translation of translations) {
    const count = targetTotals[translation];
    const centerY = targetCenters[translation];
    const node = svgElement("g", {
      class: `flow-node${
        state.translation === translation ? " is-selected" : ""
      }`,
      tabindex: "0",
      role: "button",
      "aria-label": `${label("translation", translation)}: ${count}`,
    });
    node.append(
      svgElement("rect", {
        x: rightNodeX,
        y: centerY - (count * 7) / 2,
        width: 10,
        height: count * 7,
        rx: 2,
        fill: TRANSLATION_COLORS[translation],
      }),
    );
    const text = svgElement("text", {
      x: rightLabelX,
      y: centerY + 4,
      class: "flow-label flow-label-target",
    });
    text.textContent = `${label("translation", translation)} · ${count}`;
    node.append(text);
    node.addEventListener("click", () => chooseFlowExample("", translation));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseFlowExample("", translation);
      }
    });
    svg.append(node);
  }

  elements.flow.replaceChildren(svg);
  renderFlowLegend();
}

function renderFlowBars() {
  if (!elements.flow) return;
  elements.flow.classList.add("translation-mix-host");

  const strategyCounts = openingStrategyCounts();
  const strategies = [...strategyCounts.keys()].sort(
    (a, b) =>
      strategyCounts.get(b) - strategyCounts.get(a) ||
      label("strategy", a).localeCompare(
        label("strategy", b),
        state.language === "zh" ? "zh-CN" : "en",
      ),
  );
  const translations = ["semantic", "communicative"];
  const counts = new Map();

  for (const entry of state.entries) {
    const key = `${entry.category}::${entry.translation_strategy}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  const showFlowTooltip = (event, title, detail) => {
    elements.flowTooltip.hidden = false;
    elements.flowTooltip.innerHTML = `<strong>${escapeHtml(
      title,
    )}</strong><span>${escapeHtml(detail)}</span>`;
    const hostRect = elements.flow.getBoundingClientRect();
    const targetRect = event.currentTarget.getBoundingClientRect();
    elements.flowTooltip.style.left = `${Math.min(
      Math.max(8, targetRect.left - hostRect.left + 12),
      Math.max(8, hostRect.width - 280),
    )}px`;
    elements.flowTooltip.style.top = `${Math.max(
      8,
      targetRect.top - hostRect.top - 58,
    )}px`;
  };

  const hideFlowTooltip = () => {
    elements.flowTooltip.hidden = true;
  };

  const locale = state.language === "zh" ? "zh-CN" : "en";
  const list = document.createElement("div");
  list.className = "translation-mix";
  list.setAttribute("role", "list");
  list.setAttribute("aria-label", t("flowTitle"));

  const heading = document.createElement("div");
  heading.className = "translation-mix-heading";
  heading.innerHTML = `
    <span>${escapeHtml(t("flowSource"))}</span>
    <span>${escapeHtml(t("flowTarget"))}</span>
  `;
  list.append(heading);

  for (const strategy of strategies) {
    const sourceCount = strategyCounts.get(strategy);
    const rowSelected =
      state.strategy === strategy && !state.translation;
    const row = document.createElement("div");
    row.className = `translation-mix-row${
      rowSelected ? " is-selected" : ""
    }`;
    row.setAttribute("role", "listitem");

    const strategyButton = document.createElement("button");
    strategyButton.type = "button";
    strategyButton.className = "mix-strategy";
    strategyButton.setAttribute("aria-pressed", String(rowSelected));
    strategyButton.innerHTML = `
      <span>${escapeHtml(label("strategy", strategy))}</span>
      <small>${sourceCount.toLocaleString(locale)} ${escapeHtml(
        t("mixCases"),
      )}</small>
    `;
    const strategyDetail = `${sourceCount.toLocaleString(locale)} ${t(
      "mixCases",
    )}`;
    strategyButton.addEventListener("mouseenter", (event) =>
      showFlowTooltip(event, label("strategy", strategy), strategyDetail),
    );
    strategyButton.addEventListener("focus", (event) =>
      showFlowTooltip(event, label("strategy", strategy), strategyDetail),
    );
    strategyButton.addEventListener("mouseleave", hideFlowTooltip);
    strategyButton.addEventListener("blur", hideFlowTooltip);
    strategyButton.addEventListener("click", () =>
      chooseFlowExample(strategy, ""),
    );

    const track = document.createElement("div");
    track.className = "mix-track";
    track.setAttribute(
      "aria-label",
      `${label("strategy", strategy)}: ${strategyDetail}`,
    );

    for (const translation of translations) {
      const count = counts.get(`${strategy}::${translation}`) || 0;
      if (!count) continue;
      const share = (count / sourceCount) * 100;
      const isSelected =
        state.strategy === strategy && state.translation === translation;
      const segment = document.createElement("button");
      segment.type = "button";
      segment.className = `mix-segment ${translation}${
        isSelected ? " is-selected" : ""
      }`;
      segment.style.setProperty("--segment-share", `${share}%`);
      segment.style.setProperty(
        "--segment-color",
        TRANSLATION_COLORS[translation],
      );
      segment.setAttribute("aria-pressed", String(isSelected));
      segment.setAttribute(
        "aria-label",
        t("chartCellAria", {
          strategy: label("strategy", strategy),
          translation: label("translation", translation),
          count,
        }),
      );
      segment.innerHTML =
        share >= 17
          ? `<span>${Math.round(share)}%</span>`
          : '<span aria-hidden="true"></span>';

      const detail = `${label("translation", translation)}: ${count.toLocaleString(
        locale,
      )} · ${Math.round(share)}%`;
      segment.addEventListener("mouseenter", (event) =>
        showFlowTooltip(event, label("strategy", strategy), detail),
      );
      segment.addEventListener("focus", (event) =>
        showFlowTooltip(event, label("strategy", strategy), detail),
      );
      segment.addEventListener("mouseleave", hideFlowTooltip);
      segment.addEventListener("blur", hideFlowTooltip);
      segment.addEventListener("click", () =>
        chooseFlowExample(strategy, translation),
      );
      track.append(segment);
    }

    const total = document.createElement("span");
    total.className = "mix-total";
    total.textContent = sourceCount.toLocaleString(locale);
    total.setAttribute("aria-label", strategyDetail);

    row.append(strategyButton, track, total);
    list.append(row);
  }

  elements.flow.replaceChildren(list);
  renderFlowLegend();
}

function renderFlow() {
  if (!elements.flow) return;

  const entries = getFilteredEntries();
  const strategyCounts = openingStrategyCounts(entries);
  const strategies = [...strategyCounts.keys()].sort(
    (a, b) =>
      strategyCounts.get(b) - strategyCounts.get(a) ||
      label("strategy", a).localeCompare(
        label("strategy", b),
        state.language === "zh" ? "zh-CN" : "en",
      ),
  );
  const translations = ["semantic", "communicative"];
  const links = new Map();

  for (const entry of entries) {
    const key = `${entry.category}::${entry.translation_strategy}`;
    links.set(key, (links.get(key) || 0) + 1);
  }

  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "chart-empty";
    empty.textContent = t("noResultsTitle");
    elements.flow.replaceChildren(empty);
    renderFlowLegend();
    return;
  }

  const totalCount = entries.length;
  const totalTranslations = Object.fromEntries(
    translations.map((translation) => [
      translation,
      entries.filter(
        (entry) => entry.translation_strategy === translation,
      ).length,
    ]),
  );
  const width = 840;
  const height = 640;
  const top = 58;
  const bottom = 26;
  const leftLabelX = 165;
  const leftNodeX = 180;
  const rightNodeX = 590;
  const rightLabelX = 610;
  const gap = 7;
  const minNodeHeight = 15;
  const plotHeight = height - top - bottom - gap * (strategies.length - 1);
  let unit = plotHeight / totalCount;
  let sourceHeights = strategies.map((strategy) =>
    Math.max(minNodeHeight, strategyCounts.get(strategy) * unit),
  );
  let usedHeight =
    sourceHeights.reduce((sum, value) => sum + value, 0) +
    gap * (strategies.length - 1);

  // Compress large categories proportionally while keeping every node legible.
  if (usedHeight > plotHeight) {
    const floorTotal = minNodeHeight * strategies.length;
    const flexibleHeight = Math.max(1, plotHeight - floorTotal);
    const flexibleCases = Math.max(1, totalCount);
    sourceHeights = strategies.map(
      (strategy) =>
        minNodeHeight +
        (strategyCounts.get(strategy) / flexibleCases) * flexibleHeight,
    );
  }

  const sourceY = new Map();
  let cursorY = top;
  strategies.forEach((strategy, index) => {
    sourceY.set(strategy, cursorY);
    cursorY += sourceHeights[index] + gap;
  });

  const targetGap = 26;
  const targetPlotHeight = sourceHeights.reduce(
    (sum, value) => sum + value,
    0,
  );
  const targetHeights = Object.fromEntries(
    translations.map((translation) => [
      translation,
      (totalTranslations[translation] / totalCount) * targetPlotHeight,
    ]),
  );
  const targetY = {};
  let targetCursor = top;
  for (const translation of translations) {
    targetY[translation] = targetCursor;
    targetCursor += targetHeights[translation] + targetGap;
  }

  const svg = svgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": t("flowTitle"),
    class: `flow-chart${
      state.strategy || state.translation ? " has-focus" : ""
    }`,
  });

  const sourceHeading = svgElement("text", {
    x: leftLabelX,
    y: 25,
    "text-anchor": "end",
    class: "flow-column-title",
  });
  sourceHeading.textContent = t("flowSource");
  svg.append(sourceHeading);

  const targetHeading = svgElement("text", {
    x: rightLabelX,
    y: 25,
    class: "flow-column-title",
  });
  targetHeading.textContent = t("flowTarget");
  svg.append(targetHeading);

  const showFlowTooltip = (event, title, detail) => {
    elements.flowTooltip.hidden = false;
    elements.flowTooltip.innerHTML = `<strong>${escapeHtml(
      title,
    )}</strong><span>${escapeHtml(detail)}</span>`;
    const hostRect = elements.flow.getBoundingClientRect();
    const targetRect = event.currentTarget.getBoundingClientRect();
    elements.flowTooltip.style.left = `${Math.min(
      Math.max(8, targetRect.left - hostRect.left + 12),
      Math.max(8, hostRect.width - 280),
    )}px`;
    elements.flowTooltip.style.top = `${Math.max(
      8,
      targetRect.top - hostRect.top - 58,
    )}px`;
  };

  const hideFlowTooltip = () => {
    elements.flowTooltip.hidden = true;
  };

  const setFocus = (strategy = "", translation = "") => {
    for (const ribbon of svg.querySelectorAll(".flow-ribbon")) {
      const matchesStrategy =
        !strategy || ribbon.dataset.strategy === strategy;
      const matchesTranslation =
        !translation || ribbon.dataset.translation === translation;
      ribbon.classList.toggle(
        "is-focused",
        matchesStrategy && matchesTranslation,
      );
    }
    svg.classList.toggle("has-focus", Boolean(strategy || translation));
  };

  const clearFocus = () => {
    setFocus(state.strategy, state.translation);
  };

  const targetCursors = Object.fromEntries(
    translations.map((translation) => [translation, targetY[translation]]),
  );

  strategies.forEach((strategy, index) => {
    const sourceCount = strategyCounts.get(strategy);
    const nodeTop = sourceY.get(strategy);
    const nodeHeight = sourceHeights[index];
    let floatingCursor = nodeTop;
    const strategySelected = state.strategy === strategy;

    for (const translation of translations) {
      const count = links.get(`${strategy}::${translation}`) || 0;
      if (!count) continue;
      const thickness = (count / sourceCount) * nodeHeight;
      const sourceCenter = floatingCursor + thickness / 2;
      const targetCenter =
        targetCursors[translation] +
        (count / totalTranslations[translation]) *
          targetHeights[translation] /
          2;
      const midpoint = (leftNodeX + rightNodeX) / 2;
      const selected =
        state.strategy === strategy && state.translation === translation;
      const focused =
        (!state.strategy || state.strategy === strategy) &&
        (!state.translation || state.translation === translation);
      const path = svgElement("path", {
        d: `M ${leftNodeX + 10} ${sourceCenter} C ${midpoint} ${sourceCenter}, ${midpoint} ${targetCenter}, ${rightNodeX} ${targetCenter}`,
        class: `flow-ribbon${selected ? " is-selected" : ""}${
          focused ? " is-focused" : ""
        }`,
        stroke: TRANSLATION_COLORS[translation],
        "stroke-width": Math.max(2, thickness),
        tabindex: "0",
        role: "button",
        "data-strategy": strategy,
        "data-translation": translation,
        "aria-pressed": String(selected),
        "aria-label": t("chartCellAria", {
          strategy: label("strategy", strategy),
          translation: label("translation", translation),
          count,
        }),
      });
      const detail = `${label("translation", translation)}: ${count.toLocaleString(
        state.language === "zh" ? "zh-CN" : "en",
      )}`;
      path.addEventListener("mouseenter", (event) => {
        setFocus(strategy, translation);
        showFlowTooltip(event, label("strategy", strategy), detail);
      });
      path.addEventListener("focus", (event) => {
        setFocus(strategy, translation);
        showFlowTooltip(event, label("strategy", strategy), detail);
      });
      path.addEventListener("mouseleave", () => {
        clearFocus();
        hideFlowTooltip();
      });
      path.addEventListener("blur", () => {
        clearFocus();
        hideFlowTooltip();
      });
      path.addEventListener("click", () =>
        chooseFlowExample(strategy, translation),
      );

      svg.append(path);
      floatingCursor += thickness;
      targetCursors[translation] +=
        (count / totalTranslations[translation]) *
        targetHeights[translation];
    }

    const node = svgElement("g", {
      class: `flow-node${strategySelected ? " is-selected" : ""}`,
      tabindex: "0",
      role: "button",
      "data-strategy": strategy,
      "aria-pressed": String(strategySelected),
      "aria-label": `${label("strategy", strategy)}: ${sourceCount} ${t(
        "mixCases",
      )}`,
    });
    node.append(
      svgElement("rect", {
        x: leftNodeX,
        y: nodeTop,
        width: 10,
        height: Math.max(minNodeHeight, nodeHeight),
        rx: 2,
        fill: strategySelected ? "var(--signal)" : "var(--ink)",
      }),
    );
    const labelNode = svgElement("text", {
      x: leftLabelX,
      y: nodeTop + Math.max(minNodeHeight, nodeHeight) / 2 + 4,
      "text-anchor": "end",
      class: "flow-label",
    });
    labelNode.textContent = `${label("strategy", strategy)} · ${sourceCount.toLocaleString(
      state.language === "zh" ? "zh-CN" : "en",
    )}`;
    node.append(labelNode);
    node.addEventListener("mouseenter", (event) => {
      setFocus(strategy, "");
      showFlowTooltip(
        event,
        label("strategy", strategy),
        `${sourceCount.toLocaleString(
          state.language === "zh" ? "zh-CN" : "en",
        )} ${t("mixCases")}`,
      );
    });
    node.addEventListener("focus", (event) => {
      setFocus(strategy, "");
      showFlowTooltip(
        event,
        label("strategy", strategy),
        `${sourceCount.toLocaleString(
          state.language === "zh" ? "zh-CN" : "en",
        )} ${t("mixCases")}`,
      );
    });
    node.addEventListener("mouseleave", () => {
      clearFocus();
      hideFlowTooltip();
    });
    node.addEventListener("blur", () => {
      clearFocus();
      hideFlowTooltip();
    });
    node.addEventListener("click", () => chooseFlowExample(strategy, ""));
    svg.append(node);
  });

  for (const translation of translations) {
    const count = totalTranslations[translation];
    const selected = state.translation === translation;
    const node = svgElement("g", {
      class: `flow-node${selected ? " is-selected" : ""}`,
      tabindex: "0",
      role: "button",
      "data-translation": translation,
      "aria-pressed": String(selected),
      "aria-label": `${label("translation", translation)}: ${count.toLocaleString(
        state.language === "zh" ? "zh-CN" : "en",
      )}`,
    });
    node.append(
      svgElement("rect", {
        x: rightNodeX,
        y: targetY[translation],
        width: 10,
        height: targetHeights[translation],
        rx: 2,
        fill: TRANSLATION_COLORS[translation],
      }),
    );
    const text = svgElement("text", {
      x: rightLabelX,
      y: targetY[translation] + targetHeights[translation] / 2 + 4,
      class: "flow-label flow-label-target",
    });
    text.textContent = `${label("translation", translation)} · ${count.toLocaleString(
      state.language === "zh" ? "zh-CN" : "en",
    )}`;
    node.append(text);
    node.addEventListener("mouseenter", () => setFocus("", translation));
    node.addEventListener("focus", () => setFocus("", translation));
    node.addEventListener("mouseleave", clearFocus);
    node.addEventListener("blur", clearFocus);
    node.addEventListener("click", () => chooseFlowExample("", translation));
    svg.append(node);
  }

  elements.flow.replaceChildren(svg);
  renderFlowLegend();
}

function renderFlowLegend() {
  if (!elements.flowLegend) return;
  elements.flowLegend.setAttribute("aria-label", t("translationLegend"));
  elements.flowLegend.innerHTML = ["semantic", "communicative"]
    .map(
      (translation) => `
        <span class="legend-item">
          <span class="legend-swatch" style="background:${TRANSLATION_COLORS[translation]}"></span>
          ${escapeHtml(label("translation", translation))}
        </span>
      `,
    )
    .join("");
}

function renderScatter() {
  if (!elements.scatter || !elements.scatterTooltip) return;
  const width = 760;
  const height = 390;
  const margin = { top: 24, right: 28, bottom: 58, left: 64 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  const maxWords = Math.max(...state.entries.map((entry) => entry.en_words), 10);
  const maxChars = Math.max(...state.entries.map((entry) => entry.zh_chars), 10);

  const x = (value) => margin.left + (value / maxWords) * innerWidth;
  const y = (value) =>
    margin.top + innerHeight - (value / maxChars) * innerHeight;

  const svg = svgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": t("scatterAria"),
  });

  for (let tick = 0; tick <= 4; tick += 1) {
    const xValue = (maxWords / 4) * tick;
    const yValue = (maxChars / 4) * tick;
    const xPosition = x(xValue);
    const yPosition = y(yValue);

    svg.append(
      svgElement("line", {
        x1: xPosition,
        y1: margin.top,
        x2: xPosition,
        y2: margin.top + innerHeight,
        class: "scatter-grid",
      }),
    );
    svg.append(
      svgElement("line", {
        x1: margin.left,
        y1: yPosition,
        x2: margin.left + innerWidth,
        y2: yPosition,
        class: "scatter-grid",
      }),
    );

    const xLabel = svgElement("text", {
      x: xPosition,
      y: height - 29,
      "text-anchor": "middle",
      class: "scatter-tick",
    });
    xLabel.textContent = Math.round(xValue);
    svg.append(xLabel);

    const yLabel = svgElement("text", {
      x: margin.left - 10,
      y: yPosition + 4,
      "text-anchor": "end",
      class: "scatter-tick",
    });
    yLabel.textContent = Math.round(yValue);
    svg.append(yLabel);
  }

  svg.append(
    svgElement("line", {
      x1: margin.left,
      y1: margin.top + innerHeight,
      x2: margin.left + innerWidth,
      y2: margin.top + innerHeight,
      class: "scatter-axis",
    }),
  );
  svg.append(
    svgElement("line", {
      x1: margin.left,
      y1: margin.top,
      x2: margin.left,
      y2: margin.top + innerHeight,
      class: "scatter-axis",
    }),
  );

  const xTitle = svgElement("text", {
    x: margin.left + innerWidth / 2,
    y: height - 6,
    "text-anchor": "middle",
    class: "scatter-axis-title",
  });
  xTitle.textContent = t("axisWords");
  svg.append(xTitle);

  const yTitle = svgElement("text", {
    x: -(margin.top + innerHeight / 2),
    y: 13,
    transform: "rotate(-90)",
    "text-anchor": "middle",
    class: "scatter-axis-title",
  });
  yTitle.textContent = t("axisChars");
  svg.append(yTitle);

  const coordinateCounts = new Map();
  for (const entry of state.entries) {
    const coordinateKey = `${entry.en_words}::${entry.zh_chars}`;
    const ordinal = coordinateCounts.get(coordinateKey) || 0;
    coordinateCounts.set(coordinateKey, ordinal + 1);
    const angle = ordinal * 2.399963;
    const radius = ordinal === 0 ? 0 : 3.5 + Math.floor(ordinal / 7) * 2.5;
    const jitterX = Math.cos(angle) * radius;
    const jitterY = Math.sin(angle) * radius;
    const color =
      TRANSLATION_COLORS[entry.translation_strategy] || "#7b817d";

    const point = svgElement("circle", {
      cx: x(entry.en_words) + jitterX,
      cy: y(entry.zh_chars) + jitterY,
      r: 6,
      fill: color,
      class: "scatter-point",
      tabindex: "0",
      role: "button",
      "aria-label": t("pointAria", {
        speaker: entry.speaker,
        words: entry.en_words,
        chars: entry.zh_chars,
        translation: label("translation", entry.translation_strategy),
      }),
      "data-entry-id": entry.entry_id,
    });

    const nativeTitle = svgElement("title");
    nativeTitle.textContent = `${entry.speaker}: ${entry.en_text}`;
    point.append(nativeTitle);

    const showTooltip = (event) => {
      elements.scatterTooltip.hidden = false;
      elements.scatterTooltip.innerHTML = `
        <strong>${escapeHtml(entry.speaker)}</strong>
        <span>${escapeHtml(entry.en_text)}</span>
        <span>${escapeHtml(
          t("pointStats", {
            words: entry.en_words,
            chars: entry.zh_chars,
            translation: label("translation", entry.translation_strategy),
          }),
        )}</span>
      `;
      const wrapRect = elements.scatter.getBoundingClientRect();
      const pointRect = event.currentTarget.getBoundingClientRect();
      const left = Math.min(
        Math.max(8, pointRect.left - wrapRect.left + 10),
        Math.max(8, wrapRect.width - 315),
      );
      const top = Math.max(8, pointRect.top - wrapRect.top - 78);
      elements.scatterTooltip.style.left = `${left}px`;
      elements.scatterTooltip.style.top = `${top}px`;
    };

    const hideTooltip = () => {
      elements.scatterTooltip.hidden = true;
    };

    point.addEventListener("mouseenter", showTooltip);
    point.addEventListener("focus", showTooltip);
    point.addEventListener("mouseleave", hideTooltip);
    point.addEventListener("blur", hideTooltip);
    point.addEventListener("click", () => selectEntry(entry));
    point.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectEntry(entry);
      }
    });
    svg.append(point);
  }

  elements.scatter.replaceChildren(svg);
  renderScatterLegend();
}

function renderScatterLegend() {
  if (!elements.scatterLegend) return;
  elements.scatterLegend.setAttribute("aria-label", t("translationLegend"));
  elements.scatterLegend.innerHTML = ["semantic", "communicative"]
    .map(
      (translation) => `
        <span class="legend-item">
          <span class="legend-swatch" style="background:${TRANSLATION_COLORS[translation]}"></span>
          ${escapeHtml(label("translation", translation))}
        </span>
      `,
    )
    .join("");
}

function selectEntry(entry) {
  state.selectedEntryId = entry.entry_id;
  state.visibleCount = 48;
  if (state.translation !== entry.translation_strategy) {
    state.translation = entry.translation_strategy;
    if (elements.translation) elements.translation.value = state.translation;
  }
  update();
}

function renderSelection() {
  if (!elements.selectionContent || !elements.selectionEmpty) return;
  const entry = state.entries.find(
    (candidate) => candidate.entry_id === state.selectedEntryId,
  );
  elements.selectionEmpty.hidden = Boolean(entry);
  elements.selectionContent.hidden = !entry;

  if (!entry) {
    elements.selectionContent.replaceChildren();
    return;
  }

  const enText = entry.en_segments
    .map((segment) => `<p lang="en">${escapeHtml(segment)}</p>`)
    .join("");
  const zhText = entry.zh_segments
    .map((segment) => `<p lang="zh-CN">${escapeHtml(segment)}</p>`)
    .join("");
  elements.selectionContent.innerHTML = `
    <h3>${escapeHtml(entry.speaker)}</h3>
    <div class="selection-source">${enText}</div>
    <div class="selection-translation">${zhText}</div>
    <div class="selection-tags">
      <span>${escapeHtml(label("strategy", entry.category))}</span>
      <span>${escapeHtml(label("translation", entry.translation_strategy))}</span>
    </div>
    <a href="${escapeHtml(entry.talk_url)}" target="_blank" rel="noreferrer">
      ${escapeHtml(t("openSource"))}
    </a>
  `;
}

function renderFilteredViews() {
  renderActiveFilters();
  renderResults();
  syncUrl();
}

function renderHeroSampler() {
  if (!elements.heroTabs || !state.entries.length) return;

  const samples = ["question", "data_intro", "personal_narrative"];
  if (!samples.includes(state.heroSampleStrategy)) {
    state.heroSampleStrategy = "question";
  }

  elements.heroTabs.replaceChildren();
  for (const strategy of samples) {
    const button = document.createElement("button");
    button.type = "button";
    button.role = "tab";
    button.textContent = label("strategy", strategy);
    button.className =
      strategy === state.heroSampleStrategy ? "is-active" : "";
    button.setAttribute(
      "aria-selected",
      strategy === state.heroSampleStrategy ? "true" : "false",
    );
    button.addEventListener("click", () => {
      state.heroSampleStrategy = strategy;
      renderHeroSampler();
    });
    elements.heroTabs.append(button);
  }

  const matchingEntries = state.entries.filter(
    (candidate) => candidate.category === state.heroSampleStrategy,
  );
  const preferredSlug = HERO_SAMPLE_SLUGS[state.heroSampleStrategy];
  const entry =
    matchingEntries.find((candidate) =>
      candidate.talk_url.includes(preferredSlug),
    ) ||
    matchingEntries.find((candidate) => candidate.image_path) ||
    matchingEntries[0] ||
    state.entries.find((candidate) => candidate.image_path) ||
    state.entries[0];
  const sampleIndex = samples.indexOf(entry.category) + 1;
  elements.heroSamplePosition.textContent = t("samplePosition", {
    index: sampleIndex > 0 ? sampleIndex : 1,
  });
  elements.heroSampleEn.textContent =
    entry.en_segments[0] || entry.en_text;
  elements.heroSampleZh.textContent =
    entry.zh_segments[0] || entry.zh_text;
  elements.heroSampleSource.innerHTML = `${escapeHtml(entry.speaker)}, <cite>${escapeHtml(
    entry.title,
  )}</cite>`;
  elements.heroFeatureLink.href = entry.talk_url;
  elements.heroFeatureImage.src = `${
    entry.image_path || "assets/talk-images/ted-prototype-09.jpg"
  }?v=2`;
  elements.heroFeatureImage.alt =
    state.language === "zh"
      ? `${entry.speaker} 在 TED 舞台演讲`
      : `${entry.speaker} speaking on the TED stage`;
  elements.heroPhotoKicker.textContent = t("tedTalk");
  elements.heroPhotoCaption.textContent = entry.title;
  elements.heroSampleStrategy.textContent = label(
    "strategy",
    entry.category,
  );
  elements.heroSampleTranslation.textContent = label(
    "translation",
    entry.translation_strategy,
  );
}

function update({ revealCorpus = false } = {}) {
  renderFilteredViews();
  renderHeroSampler();
  renderOpeningChart();
  renderHeatmap();
  renderFlow();
  renderInsightTable();
  renderSelection();
  if (revealCorpus) {
    navigateToView("corpus");
  }
}

async function init() {
  redirectLegacyView();
  try {
    const response = await fetch("data/corpus.json?v=20261208-3", {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Corpus request failed: ${response.status}`);
    }
    const data = await response.json();
    state.meta = data.meta;
    state.entries = data.entries;

    restoreFromUrl();
    setupControls();
    setupViewNavigation();
    normalizeFilters();
    applyStaticCopy();
    update();
  } catch (error) {
    elements.entryList.innerHTML = `
      <div class="no-results">
        <h3>The corpus could not be loaded.</h3>
        <p>
          Open the site through a local web server rather than directly from the
          file system. The static site needs to fetch <code>data/corpus.json</code>.
        </p>
      </div>
    `;
    console.error(error);
  }
}

init();
