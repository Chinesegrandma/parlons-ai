import type { Language, MistakeCategory, PracticeOptions, Session, Topic } from "./types";
export const defaults: PracticeOptions = {
  scene: "",
  situation: "",
  goals: [],
  level: "B1-B2",
  focus: "natural",
  persona: "patient",
  feedback: "each_turn",
  explanation_language: "Chinese",
  review_targets: [],
};
export type Lesson = {
  id: string;
  category: "Work" | "Everyday" | "Travel";
  topic: Topic;
  title: string;
  titleEn: string;
  opening: string;
  goalsEn: string[];
  french: string;
  situation: string;
  goals: string[];
  minutes: number;
};
export const lessons: Lesson[] = [
  {
    id: "first-day",
    titleEn: "First day at work",
    opening: "Bonjour ! Bienvenue dans l'équipe. Tu peux te présenter ?",
    goalsEn: ["Introduce yourself","Get to know the team","Clarify the first task"],
    category: "Work",
    topic: "interview",
    title: "第一天入职",
    french: "Enchanté, moi c’est…",
    situation:
      "Premier jour dans une entreprise. Tu es un collègue qui accueille la nouvelle recrue.",
    goals: ["介绍自己", "了解团队", "确认第一项任务"],
    minutes: 5,
  },
  {
    id: "presentation",
    titleEn: "Present a project",
    opening: "Bonjour ! De quel projet allez-vous nous parler aujourd'hui ?",
    goalsEn: ["Describe the project","Explain its value","Answer a follow-up"],
    category: "Work",
    topic: "interview",
    title: "第一次做汇报",
    french: "Aujourd’hui, je vous présente…",
    situation:
      "Une présentation de projet à une collègue. Écoute puis pose une question précise.",
    goals: ["介绍项目", "说明项目价值", "回答追问"],
    minutes: 7,
  },
  {
    id: "project-update",
    titleEn: "Give a project update",
    opening: "Bonjour, où en est le projet ?",
    goalsEn: ["Explain progress","Explain a difficulty","Confirm the next step"],
    category: "Work",
    topic: "interview",
    title: "汇报项目进度",
    french: "Voilà où nous en sommes.",
    situation:
      "Tu es le responsable de projet. Demande un point d’avancement, un obstacle et les prochaines étapes.",
    goals: ["说明进展", "解释一个困难", "确认下一步"],
    minutes: 5,
  },
  {
    id: "lunch",
    titleEn: "Lunch with colleagues",
    opening: "Salut ! On déjeune ensemble ?",
    goalsEn: ["Join the conversation","Ask a follow-up","Invite someone"],
    category: "Work",
    topic: "friends",
    title: "和同事吃午饭",
    french: "On déjeune ensemble ?",
    situation:
      "Tu es un collègue à la pause déjeuner. Discute du repas puis des projets du week-end.",
    goals: ["加入对话", "自然地追问", "邀请下周再聚"],
    minutes: 5,
  },
  {
    id: "clarify",
    titleEn: "Ask for clarification",
    opening: "Pour demain, j'aurais besoin d'un petit bilan du projet. C'est possible ?",
    goalsEn: ["Ask for clarification","Rephrase the request","Confirm the deadline"],
    category: "Work",
    topic: "interview",
    title: "请对方再说一次",
    french: "Si j’ai bien compris…",
    situation:
      "Tu es un collègue qui explique une tâche. L’apprenant s’entraîne à demander une précision puis à reformuler.",
    goals: ["请求澄清", "复述要求", "确认截止时间"],
    minutes: 4,
  },
  {
    id: "disagree",
    titleEn: "Disagree politely",
    opening: "Je propose de lancer le projet lundi. Qu'en pensez-vous ?",
    goalsEn: ["Respond to the suggestion","Explain a concern","Offer an alternative"],
    category: "Work",
    topic: "interview",
    title: "礼貌表达不同意见",
    french: "Je vois les choses autrement.",
    situation:
      "En réunion, propose une solution puis laisse l’apprenant exprimer un désaccord et une alternative.",
    goals: ["回应对方观点", "说明顾虑", "提出替代方案"],
    minutes: 6,
  },
  {
    id: "coffee",
    titleEn: "Order coffee",
    opening: "Bonjour ! Qu'est-ce que je vous sers ?",
    goalsEn: ["Order a drink","Ask about pastries","Choose takeaway or eat in"],
    category: "Everyday",
    topic: "cafe",
    title: "点一杯咖啡",
    french: "Un café, s’il vous plaît.",
    situation:
      "Tu es un serveur dans un café à Paris. Prends une commande et demande sur place ou à emporter.",
    goals: ["点一杯饮品", "询问甜点", "选择堂食或外带"],
    minutes: 3,
  },
  {
    id: "appointment",
    titleEn: "Book an appointment",
    opening: "Bonjour, cabinet médical, je vous écoute.",
    goalsEn: ["Explain your request","Agree on a time","Confirm the details"],
    category: "Everyday",
    topic: "doctor",
    title: "预约一个时间",
    french: "Vous avez un créneau ?",
    situation:
      "Tu es secrétaire. Organise un rendez-vous, sans conseil médical.",
    goals: ["说明需求", "约定时间", "核对信息"],
    minutes: 4,
  },
  {
    id: "dinner",
    titleEn: "Dinner for two",
    opening: "Bonsoir, vous êtes combien ?",
    goalsEn: ["Ask about a table","Ask about ingredients","Request the bill"],
    category: "Everyday",
    topic: "restaurant",
    title: "两个人的晚餐",
    french: "Une table pour deux.",
    situation:
      "Tu es serveur. Aide à choisir un plat et explique les ingrédients.",
    goals: ["询问座位", "询问配料", "请求结账"],
    minutes: 5,
  },
  {
    id: "return",
    titleEn: "Return an item",
    opening: "Bonjour, qu'est-ce qui ne va pas avec cet article ?",
    goalsEn: ["Explain the problem","Request an exchange","Clarify the conditions"],
    category: "Everyday",
    topic: "shopping",
    title: "退换商品",
    french: "Je voudrais l’échanger.",
    situation:
      "Tu es vendeur. Un client souhaite échanger un vêtement acheté hier.",
    goals: ["说明问题", "提出换货", "了解条件"],
    minutes: 5,
  },
  {
    id: "train",
    titleEn: "Take the train",
    opening: "Bonjour ! Quelle est votre destination ?",
    goalsEn: ["Ask about departure","Confirm the platform","Ask about connections"],
    category: "Travel",
    topic: "travel",
    title: "乘坐火车",
    french: "C’est quel quai ?",
    situation: "Tu travailles à la gare. Aide à trouver un train et son quai.",
    goals: ["询问发车时间", "确认站台", "了解换乘"],
    minutes: 4,
  },
  {
    id: "hotel",
    titleEn: "Check into a hotel",
    opening: "Bonjour, bienvenue à l'hôtel. Vous avez une réservation ?",
    goalsEn: ["Explain your reservation","Ask about breakfast","Discuss room needs"],
    category: "Travel",
    topic: "travel",
    title: "办理酒店入住",
    french: "J’ai une réservation.",
    situation:
      "Tu es réceptionniste dans un hôtel. Accueille le client et explique le petit-déjeuner.",
    goals: ["说明预订", "询问早餐", "提出房间需求"],
    minutes: 5,
  },
];
export type Memory = {
  id: string;
  kind: "correction" | "expression";
  original: string;
  sent: string;
  corrected: string;
  explanation: string;
  prompt: string;
  topic: Topic;
  scene: string;
  occurrences: number;
  accepted: boolean;
  reviews: number;
  due: number;
  created: number;
  /** The fragment to remember and, for a mistake, what was said instead. */
  focus?: string;
  wrong?: string;
  category?: MistakeCategory;
  /** The short sentence practised aloud; corrected keeps the whole message. */
  sentence?: string;
  /** Cue shown first. Written in meaningIn, or by hand when that is absent. */
  meaning?: string;
  meaningIn?: Language;
  reviewedAt?: number;
};
export type Notebook = {
  /** 2: one card per mistake, mistakes and saved sentences together. */
  version?: number;
  cards: Memory[];
  seen: string[];
  mistakes?: import("./mistakes").Mistake[];
  ignoredMistakes?: string[];
  practiceHistory?: PracticeRecord[];
};
/** Preserve dismissed event IDs: navigating back to a session must not resurrect a deleted card. */
export function collectMemories(
  book: Notebook,
  session: Session,
  now = Date.now(),
): Notebook {
  const seen = new Set(book.seen);
  const cards = book.cards.map((c) => ({ ...c }));
  let changed = false;
  session.messages.forEach((message, index) => {
    if (message.role !== "assistant" || !message.correction) return;
    const event = `${session.id}:${message.id}`;
    if (seen.has(event)) return;
    const user = session.messages
      .slice(0, index)
      .reverse()
      .find((m) => m.role === "user");
    if (!user) return;
    seen.add(event);
    changed = true;
    // One card per mistake: a single thing to recall each time.
    const details = message.correction_details?.length ? message.correction_details : [null];
    details.forEach((detail, position) => {
      const match = cards.find(
        (c) =>
          c.kind === "correction" &&
          c.sent === user.content &&
          c.corrected === (message.corrected_text || "") &&
          c.focus === detail?.suggestion,
      );
      if (match) {
        match.occurrences++;
        match.due = now;
        return;
      }
      cards.unshift({
        id: position ? `${event}#${position}` : event,
        kind: "correction",
        original: user.original_transcript ?? user.content,
        sent: user.content,
        corrected: message.corrected_text || "",
        explanation: detail?.explanation || message.correction || "",
        prompt: message.review_prompt || "",
        topic: session.topic,
        scene: session.options?.scene || session.topic,
        occurrences: 1,
        accepted: false,
        reviews: 0,
        due: now,
        created: now,
        ...(detail && {
          focus: detail.suggestion,
          wrong: detail.original,
          category: detail.category || "other",
        }),
      });
    });
  });
  return changed ? { ...book, cards, seen: [...seen] } : book;
}
export function reviewMemory(
  card: Memory,
  remembered: boolean,
  now = Date.now(),
): Memory {
  const reviews = remembered ? card.reviews + 1 : 0;
  const days = remembered ? [1, 3, 7, 14, 30][Math.min(reviews - 1, 4)] : 0;
  return { ...card, reviews, due: now + days * 86400000, reviewedAt: now };
}
export const DAILY_CARDS = 10;
const PLACEHOLDERS = ["你收藏的表达", "An expression you saved"];
/** Earlier notebooks kept whole messages, with their mistakes in a second list. Loses nothing. */
export function upgradeNotebook(book: Notebook): Notebook {
  if (book.version === 2) return book;
  const cards = book.cards.flatMap((card): Memory[] => {
    if (card.kind === "expression")
      return [PLACEHOLDERS.includes(card.explanation) ? card : { ...card, meaning: card.explanation }];
    const details = (book.mistakes || []).filter(
      (item) => (item.context === card.sent || item.original === card.sent) && card.corrected.includes(item.suggestion),
    );
    const unique = details.filter(
      (item, index) => details.findIndex((other) => other.suggestion === item.suggestion && other.original === item.original) === index,
    );
    if (!unique.length) return [card];
    return unique.map((item, index) => ({
      ...card,
      id: index ? `${card.id}#${index}` : card.id,
      focus: item.suggestion,
      wrong: item.original,
      category: item.category,
      explanation: item.explanation,
    }));
  });
  return { ...book, version: 2, cards };
}
/** The clause worth saying aloud: nobody rehearses a whole paragraph. */
export function clauseWith(text: string, focus = ""): string {
  const pick = (parts: string[]) => parts.map((part) => part.trim()).find((part) => part && part.includes(focus));
  const sentence = pick(text.split(/(?<=[.!?…])\s+/)) || text;
  if (!focus || sentence.split(/\s+/).length <= 12) return sentence;
  const clause = pick(sentence.split(/,\s+|;\s+|\s+(?=(?:mais|parce|donc|car|et)\s)/)) || sentence;
  const alone = clause.replace(/^(?:mais|donc|car|et)\s+/, "");
  if (!alone.includes(focus)) return clause;
  return alone.startsWith(focus) ? alone : alone[0].toUpperCase() + alone.slice(1);
}
export const sentenceOf = (card: Memory) =>
  card.sentence || clauseWith(card.corrected || card.sent, card.focus);
export const needsMeaning = (card: Memory, language: Language) =>
  !card.meaning || Boolean(card.meaningIn && card.meaningIn !== language);
/** Today's cards: overdue first, frequent mistakes before the rest, never an endless pile. */
export function dueCards(book: Notebook, now = Date.now(), limit = DAILY_CARDS) {
  const today = localDay(new Date(now));
  const done = book.cards.filter((c) => c.reviewedAt && c.due > now && localDay(new Date(c.reviewedAt)) === today).length;
  return book.cards
    .filter((c) => c.due <= now && (c.corrected || c.sent))
    .sort((a, b) => b.occurrences - a.occurrences || a.due - b.due)
    .slice(0, Math.max(0, limit - done));
}

/** Pace follows the level until the learner sets it themselves. */
export const paceFor = (level: PracticeOptions["level"]) =>
  level === "A1-A2" ? { slow: true, pauseMs: 4000 } : { slow: false, pauseMs: 2500 };
export type PracticeRecord = { id: string; topic: Topic; scene: string; day: string; updated: number; turns: number; spokenTurns: number; messages: Session["messages"]; };
export function localDay(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
}
export function trackPractice(book: Notebook, session: Session, now = new Date()): Notebook {
  const user = session.messages.filter(m => m.role === "user");
  if (!user.length) return book;
  const history = book.practiceHistory || [];
  const day = localDay(now);
  const previous = history.find(r => r.id === session.id);
  if (previous && previous.turns === user.length && previous.messages.length === Math.min(session.messages.length,100)) return book;
  const record: PracticeRecord = { id: session.id, topic: session.topic, scene: session.options?.scene || "", day, updated: now.getTime(), turns: user.length, spokenTurns: user.filter(m => m.original_transcript != null).length, messages: session.messages.slice(-100) };
  return { ...book, practiceHistory: [record, ...history.filter(r => !(r.id === record.id && r.day === day))].slice(0, 60) };
}
export function practiceStreak(history: PracticeRecord[], today = new Date()) {
  const days = new Set(history.map(r => r.day));
  const date = new Date(today);
  if (!days.has(localDay(date))) date.setDate(date.getDate()-1);
  let count = 0;
  while (days.has(localDay(date))) { count++; date.setDate(date.getDate()-1); }
  return count;
}
export function dailyLesson(history: PracticeRecord[], today = new Date()) {
  const day = localDay(today);
  const recent = new Set(history.filter(r => r.day !== day).slice(0,4).map(r => r.topic));
  const choices = lessons.filter(l => !recent.has(l.topic));
  const pool = choices.length ? choices : lessons;
  const index = Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000);
  return pool[index % pool.length];
}

const sceneGoals: Partial<Record<Topic,[string[],string[]]>> = {
  "bank_card": [
    [
      "说明开户需求",
      "询问所需材料"
    ],
    [
      "Explain account needs",
      "Ask about required documents"
    ]
  ],
  "bank_transfer": [
    [
      "说明转账需求",
      "确认费用与时间"
    ],
    [
      "Explain transfer needs",
      "Confirm cost and timing"
    ]
  ],
  "doctor": [
    [
      "说明预约需求",
      "确认预约时间"
    ],
    [
      "Explain appointment needs",
      "Agree on a time"
    ]
  ],
  "symptoms": [
    [
      "描述症状",
      "说明持续时间"
    ],
    [
      "Describe symptoms",
      "Explain duration"
    ]
  ],
  "renting": [
    [
      "描述租房需求",
      "询问条件"
    ],
    [
      "Describe housing needs",
      "Ask about conditions"
    ]
  ],
  "post": [
    [
      "说明寄件需求",
      "确认价格与时效"
    ],
    [
      "Explain mailing needs",
      "Confirm price and timing"
    ]
  ],
  "customer_service": [
    [
      "说明问题",
      "提出解决方案"
    ],
    [
      "Explain the issue",
      "Request a solution"
    ]
  ],
  "restaurant": [
    [
      "点餐",
      "询问配料或结账"
    ],
    [
      "Order food",
      "Ask about ingredients or the bill"
    ]
  ],
  "cafe": [
    [
      "点饮品",
      "确认堂食或外带"
    ],
    [
      "Order a drink",
      "Confirm takeaway or eat in"
    ]
  ],
  "shopping": [
    [
      "描述想买的商品",
      "询问尺码或价格"
    ],
    [
      "Describe what you want",
      "Ask about size or price"
    ]
  ],
  "transport": [
    [
      "说明目的地",
      "询问票价或时间"
    ],
    [
      "State your destination",
      "Ask about fare or timing"
    ]
  ],
  "travel": [
    [
      "说明目的地",
      "确认路线"
    ],
    [
      "State destination",
      "Confirm route"
    ]
  ],
  "self_intro": [
    [
      "自我介绍",
      "自然追问"
    ],
    [
      "Introduce yourself",
      "Ask a follow-up"
    ]
  ],
  "friends": [
    [
      "分享近况",
      "回应对方"
    ],
    [
      "Share news",
      "Respond naturally"
    ]
  ],
  "invite": [
    [
      "提出邀请",
      "协商时间地点"
    ],
    [
      "Make an invitation",
      "Agree on time and place"
    ]
  ],
  "decline": [
    [
      "礼貌拒绝",
      "提出替代选择"
    ],
    [
      "Decline politely",
      "Offer an alternative"
    ]
  ],
  "course": [
    [
      "说明选课需求",
      "核对时间与条件"
    ],
    [
      "Explain course needs",
      "Check timing and requirements"
    ]
  ],
  "teacher": [
    [
      "说明问题",
      "请求澄清"
    ],
    [
      "Explain a difficulty",
      "Ask for clarification"
    ]
  ],
  "report": [
    [
      "说明进展",
      "确认下一步"
    ],
    [
      "Explain progress",
      "Confirm next steps"
    ]
  ],
  "interview": [
    [
      "介绍经历",
      "回应追问"
    ],
    [
      "Describe experience",
      "Answer a follow-up"
    ]
  ]
};
export function goalsFor(topic: Topic | undefined, language: "zh" | "en") { return topic ? sceneGoals[topic]?.[language==="en"?1:0] || [] : []; }
