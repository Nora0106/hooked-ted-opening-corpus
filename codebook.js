const CODEBOOK_ENTRIES = [
  {
    key: "direct_thesis",
    name: { en: "Direct thesis", zh: "直接论点" },
    definition: {
      en: "The opening states the talk's central claim or position before developing evidence.",
      zh: "开场直接提出演讲的核心主张或立场，随后再展开论证。",
    },
    theory: {
      en: "Classical rhetoric: the propositio, or clear statement of the case.",
      zh: "古典修辞学：propositio，即对核心命题的清楚陈述。",
    },
    rule: {
      en: "Code as Direct thesis when the first complete unit is declarative and presents the main proposition. If a number, quotation, or personal memory frames the proposition first, use that more specific category.",
      zh: "当第一个完整单位以陈述句直接提出演讲主旨时，编码为直接论点。如果数字、引语或个人回忆先构成框架，则归入更具体的类别。",
    },
    positive: {
      en: "Derek Sivers begins by naming leadership and how to start a movement as the talk's subject.",
      zh: "Derek Sivers 开场即说明演讲主题是领导力以及如何发起一场运动。",
    },
    negative: {
      en: "Alisa Miller begins with a question rather than an explicit thesis.",
      zh: "Alisa Miller 以提问开始，而非直接陈述主旨。",
    },
    boundary: {
      en: "An emphatic “I believe...” can resemble a Provocative claim. It remains Direct thesis unless the statement deliberately challenges an assumption.",
      zh: "语气强烈的“我相信……”可能接近反差论断；只有当它刻意挑战既有预期时，才归入后者。",
    },
  },
  {
    key: "personal_narrative",
    name: { en: "Personal narrative", zh: "个人叙事" },
    definition: {
      en: "The speaker begins with a personal experience, memory, family detail, or self-introduction that frames the talk.",
      zh: "演讲者以个人经历、回忆、家庭细节或自我介绍开场，并借此建立演讲框架。",
    },
    theory: {
      en: "Narrative analysis: orientation and complication in personal storytelling (Labov & Waletzky, 1967).",
      zh: "叙事分析：个人故事中的背景定位与情节复杂化（Labov & Waletzky, 1967）。",
    },
    rule: {
      en: "Code when the opening's main action is a first-person account. Merely using “I” in an opinion statement is not enough.",
      zh: "当开场的主要动作是第一人称经历叙述时使用。仅仅在观点句中使用“我”并不构成个人叙事。",
    },
    positive: {
      en: "Kamal Meattle begins with the year he became allergic to Delhi's air.",
      zh: "Kamal Meattle 从自己开始对德里空气过敏的那一年讲起。",
    },
    negative: {
      en: "“I believe...” introduces a claim rather than a sequence of personal events.",
      zh: "“我相信……”是在提出主张，并没有展开个人事件。",
    },
    boundary: {
      en: "A self-introduction such as “I design computers and study brains” is Personal narrative when it frames the speaker's later topic through lived experience.",
      zh: "像“我设计电脑并研究大脑”这样的自我介绍，如果通过个人经验引出后续主题，就归为个人叙事。",
    },
  },
  {
    key: "question",
    name: { en: "Question", zh: "提问" },
    definition: {
      en: "The speaker opens by asking the audience a direct or rhetorical question.",
      zh: "演讲者通过直接提问或反问开启演讲。",
    },
    theory: {
      en: "Rhetorical situation and audience address (Bitzer, 1968).",
      zh: "修辞情境与受众召唤理论（Bitzer, 1968）。",
    },
    rule: {
      en: "Code when the first complete unit is interrogative in form and the question is the dominant opening move.",
      zh: "当第一个完整单位采用疑问形式，并且提问是主导性开场动作时使用。",
    },
    positive: {
      en: "Alisa Miller asks how the news shapes the way we see the world.",
      zh: "Alisa Miller 追问新闻如何塑造我们看世界的方式。",
    },
    negative: {
      en: "A declarative sentence with a question mark added for emphasis is not sufficient.",
      zh: "仅仅为了强调而在陈述句后加问号，并不构成提问类别。",
    },
    boundary: {
      en: "“Imagine...” can be phrased as a question. If the main action is asking the audience to imagine a situation, code Hypothetical.",
      zh: "“想象……”有时也能写成问句；如果主要动作是要求听众设想情境，则归为假设情境。",
    },
  },
  {
    key: "data_intro",
    name: { en: "Data introduction", zh: "数据引入" },
    definition: {
      en: "A number, scale, rate, or measurable fact provides the main evidence or surprise in the opening.",
      zh: "以数字、规模、比例或可量化事实作为开场的主要证据或意外点。",
    },
    theory: {
      en: "Argumentation based on quantities and verifiable evidence (Perelman & Olbrechts-Tyteca, 1969).",
      zh: "以数量与可验证证据为基础的论证（Perelman & Olbrechts-Tyteca, 1969）。",
    },
    rule: {
      en: "Code when a quantified fact carries the opening's main rhetorical weight, not when a number is incidental.",
      zh: "当量化事实承担开场的主要修辞作用时使用；偶然出现的数字不算。",
    },
    positive: {
      en: "Adam Ostrow begins with the projected number of people using social networking sites.",
      zh: "Adam Ostrow 以预计使用社交网站的人数开场。",
    },
    negative: {
      en: "“I have two jobs” remains Personal narrative because the number identifies the speaker's experience.",
      zh: "“我有两份工作”仍是个人叙事，因为数字用于说明演讲者经历。",
    },
    boundary: {
      en: "A date can support either data or Scene setting. Code Data introduction when measurement is central; code Scene setting when time establishes atmosphere.",
      zh: "日期既可支持数据引入也可支持场景描写：当测量的重要性居首时归入数据，当时间主要用于营造场景时归入场景。",
    },
  },
  {
    key: "common_ground",
    name: { en: "Common ground", zh: "共识" },
    definition: {
      en: "The opening starts from knowledge, experience, or values the audience is expected to share.",
      zh: "开场从听众预期共享的知识、经验或价值出发。",
    },
    theory: {
      en: "Common ground and audience agreement in argumentation (Clark, 1996; Perelman & Olbrechts-Tyteca, 1969).",
      zh: "论证中的共同基础与受众认同（Clark, 1996；Perelman & Olbrechts-Tyteca, 1969）。",
    },
    rule: {
      en: "Code when the opening explicitly invokes collective knowledge or shared experience through forms such as “we all” or “many of us”.",
      zh: "当开场明确通过“我们都”“我们许多人”等形式唤起集体知识或共同经验时使用。",
    },
    positive: {
      en: "Majora Carter begins from what the audience has already heard about sustainable development.",
      zh: "Majora Carter 从听众早已听过可持续发展的说法开始。",
    },
    negative: {
      en: "A personal memory does not establish Common ground merely because the speaker says “we”.",
      zh: "仅仅因为演讲者使用“我们”，个人回忆也不会自动成为共识。",
    },
    boundary: {
      en: "Shared experience can introduce a personal story. Code Personal narrative when the story dominates; code Common ground when the shared premise carries the opening.",
      zh: "共同经历也可能引出个人故事；当故事占主导时归为个人叙事，当共享前提承担开场作用时归为共识。",
    },
  },
  {
    key: "famous_quote",
    name: { en: "Famous quotation", zh: "名人名言" },
    definition: {
      en: "The speaker begins by quoting or explicitly invoking a recognised person or text.",
      zh: "演讲者以引用或明确提及知名人物、文本开场。",
    },
    theory: {
      en: "Intertextuality and borrowing authority from a prior voice (Kristeva, 1980).",
      zh: "互文性，以及借助既有声音建立权威（Kristeva, 1980）。",
    },
    rule: {
      en: "Code when a quotation or named prior voice provides the opening frame.",
      zh: "当引语或具名他人的声音构成开场框架时使用。",
    },
    positive: {
      en: "Robert Thurman opens by quoting Albert Einstein.",
      zh: "Robert Thurman 以引用阿尔伯特·爱因斯坦开场。",
    },
    negative: {
      en: "A speaker's own memorable sentence is not a Famous quotation.",
      zh: "演讲者自己写出的精彩句子不属于名人名言。",
    },
    boundary: {
      en: "A quotation can also illustrate an analogy or thesis. Code Famous quotation when the borrowed voice is the first and dominant move.",
      zh: "引语也能服务于类比或论点；当借来的声音是第一个且主导性的动作时，才归为名人名言。",
    },
  },
  {
    key: "humor",
    name: { en: "Humor", zh: "幽默" },
    definition: {
      en: "The opening uses a joke, comic reversal, wordplay, or an intentionally funny observation.",
      zh: "开场使用笑话、反差、文字游戏或有意制造的幽默观察。",
    },
    theory: {
      en: "Incongruity and verbal humour (Attardo, 1994).",
      zh: "不协调理论与言语幽默（Attardo, 1994）。",
    },
    rule: {
      en: "Code when humour is the main attention-getting action, not merely a trace in the wording.",
      zh: "当幽默是主要的吸引注意动作时使用；仅仅是措辞上的轻微趣味不足以归类。",
    },
    positive: {
      en: "Jamil Abu-Wardeh opens with “righting writing wrongs”, a deliberate pun.",
      zh: "Jamil Abu-Wardeh 以刻意双关的“righting writing wrongs”开场。",
    },
    negative: {
      en: "A light tone without a comic structure remains Direct thesis or another category.",
      zh: "只有轻松的语调而没有幽默结构时，仍归为直接论点或其他类别。",
    },
    boundary: {
      en: "A funny personal anecdote could fit Humor or Personal narrative. Code Humor when the punchline controls the opening; code Personal narrative when the story controls it.",
      zh: "有趣的个人轶事可能同时符合两类别。包袱控制开场时归为幽默；故事发展控制开场时归为个人叙事。",
    },
  },
  {
    key: "analogy",
    name: { en: "Analogy", zh: "类比" },
    definition: {
      en: "The opening explains an unfamiliar idea by explicitly comparing it with a familiar one.",
      zh: "开场通过将陌生概念与熟悉概念明确比较来解释前者。",
    },
    theory: {
      en: "Structure-mapping theory of analogy (Gentner, 1983).",
      zh: "类比的结构映射理论（Gentner, 1983）。",
    },
    rule: {
      en: "Code when an explicit comparison organises the opening, not when “like” is only a filler.",
      zh: "当明确比较构成开场结构时使用；“like”只是口语填充词时不算。",
    },
    positive: {
      en: "Alan Kay compares TED's shared understanding with what a dog or AI might understand.",
      zh: "Alan Kay 将 TED 现场的共同理解与小狗或人工智能可能理解的内容相比较。",
    },
    negative: {
      en: "A factual comparison of two statistics is Data introduction rather than Analogy.",
      zh: "两个统计数字的事实比较属于数据引入，而不是类比。",
    },
    boundary: {
      en: "An imagined comparison may resemble Hypothetical. Code Analogy when the comparison itself drives the explanation.",
      zh: "想象式比较可能接近假设情境；当比较本身推动解释时归为类比。",
    },
  },
  {
    key: "hypothetical",
    name: { en: "Hypothetical", zh: "假设情境" },
    definition: {
      en: "The opening invites the audience to imagine or consider a possible scenario.",
      zh: "开场邀请听众想象或考虑一个可能情境。",
    },
    theory: {
      en: "Conceptual blending and mental-space construction (Fauconnier & Turner, 2002).",
      zh: "概念整合与心理空间建构（Fauconnier & Turner, 2002）。",
    },
    rule: {
      en: "Code when “imagine”, “suppose”, “picture” or an equivalent counterfactual frames the opening.",
      zh: "当“imagine”“suppose”“picture”或等价的反事实框架构成开场时使用。",
    },
    positive: {
      en: "Paola Antonelli asks the audience to imagine heaven as satisfied curiosity.",
      zh: "Paola Antonelli 请听众想象天堂就是好奇心得到满足。",
    },
    negative: {
      en: "A real event described from memory is Personal narrative or Scene setting.",
      zh: "从记忆中讲述的真实事件属于个人叙事或场景描写。",
    },
    boundary: {
      en: "A hypothetical question is also interrogative. Code Hypothetical when the imagined scenario, rather than the question form, drives the opening.",
      zh: "假设问题也具有疑问形式；当推动开场的是想象情境而非提问形式时，归为假设情境。",
    },
  },
  {
    key: "scene_setting",
    name: { en: "Scene setting", zh: "场景描写" },
    definition: {
      en: "Time, place, or sensory detail establishes a scene before the talk's main claim.",
      zh: "在主要论点出现前，先以时间、地点或感官细节建立场景。",
    },
    theory: {
      en: "Orientation in narrative structure (Labov & Waletzky, 1967).",
      zh: "叙事结构中的背景定位（Labov & Waletzky, 1967）。",
    },
    rule: {
      en: "Code when scene-building is the opening's dominant rhetorical work.",
      zh: "当场景建构是开场的主要修辞工作之时使用。",
    },
    positive: {
      en: "Kakenya Ntaiya introduces a group of people in Kenya before developing the story.",
      zh: "Kakenya Ntaiya 先介绍肯尼亚的一群人，再展开故事。",
    },
    negative: {
      en: "A bare date used as statistical evidence is Data introduction.",
      zh: "仅把日期作为统计证据使用属于数据引入。",
    },
    boundary: {
      en: "A vivid childhood place may also be Personal narrative. Code Scene setting when atmosphere and location dominate; code Personal narrative when personal action dominates.",
      zh: "生动的童年地点也可能属于个人叙事。氛围与地点占主导时归为场景描写；个人行动占主导时归为个人叙事。",
    },
  },
  {
    key: "audience_prompt",
    name: { en: "Audience prompt", zh: "观众互动" },
    definition: {
      en: "The speaker asks the audience to perform an action, answer, look, or participate immediately.",
      zh: "演讲者要求听众立即行动、回答、观察或参与。",
    },
    theory: {
      en: "Metadiscourse and explicit audience engagement (Hyland, 2005).",
      zh: "元话语与显性受众互动（Hyland, 2005）。",
    },
    rule: {
      en: "Code when an imperative or direct request governs the opening.",
      zh: "当祈使句或直接请求主导开场时使用。",
    },
    positive: {
      en: "Dennis vanEngelsdorp asks the audience to nod to the people beside them.",
      zh: "Dennis vanEngelsdorp 请听众向身边的人点头。",
    },
    negative: {
      en: "“Let me tell you...” introduces the speaker's explanation and is usually Direct thesis.",
      zh: "“让我告诉你……”是在引出演讲者说明，通常属于直接论点。",
    },
    boundary: {
      en: "A question asking listeners to act can fit Question. Code Audience prompt when the requested action is more important than information seeking.",
      zh: "要求听众行动的疑问句可能也是提问；当请求行动比获取信息更重要时归为观众互动。",
    },
  },
  {
    key: "provocative_claim",
    name: { en: "Provocative claim", zh: "反差论断" },
    definition: {
      en: "The opening deliberately challenges an expectation or presents a striking, potentially controversial position.",
      zh: "开场刻意挑战预期，或提出强烈且可能引发争议的立场。",
    },
    theory: {
      en: "Strategic manoeuvring in argumentation (van Eemeren & Grootendorst, 2004).",
      zh: "论辩中的策略性操作（van Eemeren & Grootendorst, 2004）。",
    },
    rule: {
      en: "Code when the opening creates attention by breaking an expected frame, not merely by being emphatic.",
      zh: "当开场通过打破预期框架来吸引注意时使用；仅仅语气强烈并不足够。",
    },
    positive: {
      en: "Roger Ebert opens with the paradox “These are my words, but this is not my voice.”",
      zh: "Roger Ebert 以悖论式句子开场：“这是我的文字，却不是我的声音。”",
    },
    negative: {
      en: "A neutral statement of the topic is Direct thesis.",
      zh: "中性陈述主题属于直接论点。",
    },
    boundary: {
      en: "A controversial quotation could fit Famous quotation. Code Provocative claim when the speaker's own challenge, rather than borrowed authority, is dominant.",
      zh: "有争议的引语也可能属于名人名言；当主导力量是演讲者自己的挑战而非借来的权威时，归为反差论断。",
    },
  },
  {
    key: "other",
    name: { en: "Greeting / warm-up", zh: "问候开场" },
    definition: {
      en: "The opening mainly greets, thanks, or acknowledges the occasion before substantive content begins.",
      zh: "在实质内容开始前，开场主要用于问候、致谢或回应场合。",
    },
    theory: {
      en: "Phatic communion and social opening (Malinowski, 1923).",
      zh: "寒暄交际与社会性开场（Malinowski, 1923）。",
    },
    rule: {
      en: "Code when the first complete unit performs primarily social acknowledgement rather than argument.",
      zh: "当第一个完整单位主要执行社交回应而非论证功能时使用。",
    },
    positive: {
      en: "“Good afternoon” or “Thank you” can form the whole opening case.",
      zh: "“Good afternoon”或“Thank you”可以单独构成一个开场案例。",
    },
    negative: {
      en: "A greeting followed by a clear thesis may be coded for the thesis when that content dominates the case.",
      zh: "问候后立即出现明确论点，并且论点占主导时，应归入该论点类别。",
    },
    boundary: {
      en: "A thank-you that launches directly into a joke belongs to Humor; a thank-you alone remains Greeting / warm-up.",
      zh: "致谢后立即进入笑话时归为幽默；只有致谢本身时归为问候开场。",
    },
  },
];

const CODEBOOK_TRANSLATIONS = {
  en: {
    title: "Codebook",
    intro:
      "These categories identify the speaker's dominant first move. The labels are mutually exclusive for counting, even when an opening contains several rhetorical signals. Translation is coded separately with Newmark's semantic and communicative orientations.",
    fieldLabels: [
      "Definition",
      "Theory source",
      "Decision rule",
      "Positive example",
      "Negative example",
      "Boundary case",
    ],
    changeLog: "Codebook change log",
    changeLogBody:
      "Version 1 tested an initial four-line window. Version 2 reduced the unit to one complete line or two closely linked lines. Version 3 separated greeting/warm-up from other openings and added audience prompt so that direct requests were not hidden inside the question category. The 13-category scheme was retained at the project owner's request; this is a documented deviation from the brief's suggested three-to-six-category range.",
  },
  zh: {
    title: "编码手册",
    intro:
      "这些类别用于识别演讲者最主要的第一个动作。即使一段开场同时包含多种修辞信号，计数时也只记录一个主导类别。翻译则依据纽马克的语义翻译与交际翻译另行编码。",
    fieldLabels: ["定义", "理论来源", "判断规则", "正例", "反例", "边界案例"],
    changeLog: "编码手册修改记录",
    changeLogBody:
      "第 1 版使用四行窗口。第 2 版将单位缩短为一个完整字幕行，或两条紧密关联的字幕。第 3 版把问候开场独立出来，并增加观众互动类别，避免把直接请求混入提问。根据项目负责人的决定，目前保留 13 个类别；这是对任务说明中三至六类建议的明确偏离。",
  },
};

function renderCodebook() {
  const root = document.querySelector("#codebook-list");
  if (!root) return;
  const lang = document.documentElement.lang === "zh-CN" ? "zh" : "en";
  const copy = CODEBOOK_TRANSLATIONS[lang];
  const title = document.querySelector("#codebook-title");
  const intro = document.querySelector("#codebook-intro");
  const logTitle = document.querySelector("#codebook-log-title");
  const logBody = document.querySelector("#codebook-log-body");
  if (title) title.textContent = copy.title;
  if (intro) intro.textContent = copy.intro;
  if (logTitle) logTitle.textContent = copy.changeLog;
  if (logBody) logBody.textContent = copy.changeLogBody;

  root.innerHTML = CODEBOOK_ENTRIES.map((entry, index) => {
    const fields = [
      ["definition", entry.definition[lang]],
      ["theory", entry.theory[lang]],
      ["rule", entry.rule[lang]],
      ["positive", entry.positive[lang]],
      ["negative", entry.negative[lang]],
      ["boundary", entry.boundary[lang]],
    ];
    return `
      <details class="codebook-entry">
        <summary>
          <span class="codebook-number">${String(index + 1).padStart(2, "0")}</span>
          <span>
            <strong>${entry.name[lang]}</strong>
            <small>${entry.name[lang === "en" ? "zh" : "en"]}</small>
          </span>
        </summary>
        <div class="codebook-fields">
          ${fields
            .map(
              ([field, value], fieldIndex) => `
                <div>
                  <h3>${copy.fieldLabels[fieldIndex]}</h3>
                  <p>${value}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </details>
    `;
  }).join("");
}

renderCodebook();
document.addEventListener("languagechange", renderCodebook);
