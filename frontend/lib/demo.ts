import { sceneOpening } from "./persona";
import { catalog } from "./catalog";
import type { api } from "./api";
import type { Session, Topic } from "./types";

const openings = Object.fromEntries(
  catalog.map((scene) => [scene.id, sceneOpening(scene)]),
) as Record<Topic, string>;
const sessions = new Map<string, Session>();
const KEY = "parlons-local-demo-data";
function restore() {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(stored))
      for (const item of stored) {
        if (
          item &&
          typeof item.id === "string" &&
          item.topic in openings &&
          Array.isArray(item.messages)
        )
          sessions.set(item.id, item);
      }
  } catch {
    /* Demo works in memory if storage is blocked. */
  }
}
function save() {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify(Array.from(sessions.values()).slice(-20)),
    );
  } catch {
    /* Nonessential demo persistence. */
  }
}
function tone() {
  const length = 3200;
  const buffer = new ArrayBuffer(44 + length * 2);
  const view = new DataView(buffer);
  const text = (offset: number, value: string) =>
    [...value].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  text(0, "RIFF");
  view.setUint32(4, 36 + length * 2, true);
  text(8, "WAVE");
  text(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 16000, true);
  view.setUint32(28, 32000, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, length * 2, true);
  for (let i = 0; i < length; i++)
    view.setInt16(
      44 + i * 2,
      Math.sin((i * 2 * Math.PI * 440) / 16000) * 1800 * (1 - i / length),
      true,
    );
  return new Blob([buffer], { type: "audio/wav" });
}
/** Local, scripted UI demonstration. No fetch, providers, microphone or real evaluation. */
export const demoApi: typeof api = {
  rewrite: async (text, style, language) => ({
    expression:
      style === "polite"
        ? "Est-ce que vous pourriez me donner un coup de main, s'il vous plaît ?"
        : "Tu peux me filer un coup de main ?",
    explanation:
      language === "zh"
        ? style === "polite"
          ? "示例：礼貌、自然，适合不熟悉的人或正式场合。"
          : "示例：适合熟悉的朋友之间，口语化但不粗俗。"
        : style === "polite"
          ? "Demo: polite and natural for formal settings."
          : "Demo: casual contemporary French among friends.",
  }),

  translate: async (_text, language) => ({
    translation:
      language === "zh"
        ? "演示翻译：这是法语回答的中文意思。"
        : "Demo translation of this French reply.",
  }),
  health: async () => ({
    mode: "mock",
    speech_ready: true,
    stt_ready: true,
    mock_ai: true,
  }),
  voices: async () => ({
    voices: [{ id: "default", name: "Demo tone (not a voice)" }],
  }),
  session: async (id, topic, options) => {
    restore();
    if (!sessions.has(id)) {
      sessions.set(id, {
        id,
        topic,
        options,
        messages: [
          {
            id: 1,
            role: "assistant",
            content:
              options?.opening ||
              (options?.situation && topic === "daily"
                ? "Bonjour ! Je vous écoute. De quoi avez-vous besoin ?"
                : openings[topic]),
          },
        ],
      });
      save();
    }
    return structuredClone(sessions.get(id)!);
  },
  history: async (id) => {
    const session = sessions.get(id);
    if (!session) throw new Error("Demo session not found");
    return structuredClone(session);
  },
  chat: async (id, text, transcriptId, preferences) => {
    const session = sessions.get(id);
    if (!session) throw new Error("Demo session not found");
    await new Promise((resolve) => setTimeout(resolve, 650));
    let correction = "";
    if (/une café/i.test(text))
      correction =
        "示例反馈：café 是阳性名词，应说 un café。可以说：Je voudrais un café, s’il vous plaît.";
    else if (/je suis aller/i.test(text))
      correction =
        "示例反馈：aller 的过去分词是 allé。这里可说 Je suis allé au café.；女性说话者用 allée。";
    if (preferences?.language === "en" && correction) {
      correction = /une café/i.test(text)
        ? "Demo feedback: café is masculine. Say un café."
        : "Demo feedback: use the past participle allé (allée for a female speaker).";
    }
    if (preferences?.practice_mode === "conversation") correction = "";
    const replies: Partial<Record<Topic, string>> = {
      restaurant:
        "Bien sûr ! Je vous recommande le plat du jour. Souhaitez-vous voir la carte ?",
      shopping:
        "Avec plaisir ! Quelle taille cherchez-vous ? Vous pouvez l’essayer ici.",
      doctor:
        "Nous avons un créneau demain à dix heures. Est-ce que cela vous convient ?",
      friends:
        "Avec plaisir ! Samedi après-midi, ça te va ? On peut se retrouver devant le cinéma.",
      cafe: "Avec plaisir ! Vous préférez un espresso ou un café allongé ? Et avec ça, un croissant ?",
      daily: "Merci de partager ça ! Qu’est-ce que tu aimerais faire ensuite ?",
      travel:
        "Très bon choix ! Tu préfères découvrir les musées ou te promener dans la ville ?",
      interview:
        "Merci pour cette présentation. Pouvez-vous me parler d’un projet qui vous tient à cœur ?",
    };
    const reply =
      replies[session.topic] ||
      "D’accord ! Pouvez-vous m’en dire un peu plus sur ce dont vous avez besoin ?";
    const nextId = session.messages.length + 1;
    session.messages.push(
      {
        id: nextId,
        role: "user",
        content: text,
        ...(transcriptId
          ? {
              original_transcript: "Je voudrais une café, s’il vous plaît.",
              edited_transcript: text,
            }
          : {}),
      },
      {
        id: nextId + 1,
        role: "assistant",
        content: reply,
        correction,
        corrected_text: /une café/i.test(text)
          ? text.replace(/une café/gi, "un café")
          : /je suis aller/i.test(text)
            ? text.replace(/je suis aller/gi, "Je suis allé")
            : "",
        review_prompt: correction
          ? "换一种饮品，试着用正确的冠词礼貌点单。"
          : "",
      },
    );
    save();
    return { reply, correction, mode: "mock" };
  },
  savedReview: async () => ({
    summary: "这是预设演示总结，不评估真实语言水平。",
    strengths: [],
    corrections: [],
  }),
  sessions: async () => {
    restore();
    return {
      sessions: [...sessions.values()]
        .map((session) => ({
          id: session.id,
          topic: session.topic,
          created_at: "",
          situation: session.options?.situation || "",
          turns: session.messages.filter((m) => m.role === "user").length,
          reviewed: false,
        }))
        .filter((item) => item.turns > 0)
        .reverse(),
    };
  },
  deleteSession: async (id) => {
    sessions.delete(id);
    save();
    return { deleted: true };
  },
  help: async (_id, _wanted, _level, language) => ({
    suggestions: [
      {
        fr: "Je voudrais prendre rendez-vous, s’il vous plaît.",
        meaning:
          language === "zh" ? "示例：我想预约。" : "Demo: a polite request.",
      },
    ],
  }),
  prepare: async (_situation, _level, language) => {
    const zh = language === "zh";
    return {
      partner: "une personne à l’accueil",
      partner_label: zh ? "前台工作人员（示例）" : "Receptionist (demo)",
      opening: "Bonjour, je vous écoute. Que puis-je faire pour vous ?",
      goals: zh
        ? ["说明来意", "问清下一步", "复述确认"]
        : ["Say why you came", "Ask what happens next", "Confirm"],
      phrases: [
        {
          fr: "Bonjour, je viens pour une question.",
          meaning: zh ? "您好，我来咨询一件事。" : "Hello, I have a question.",
        },
      ],
      questions: [
        {
          fr: "C’est à quel sujet ?",
          meaning: zh ? "是关于什么事？" : "What is it about?",
        },
      ],
    };
  },
  debrief: async ({ language }) => ({
    explanation:
      language === "zh"
        ? "示例：对方可能是在请你补一份材料。"
        : "Demo: they were probably asking for another document.",
    phrases: [
      {
        fr: "Quel document manque-t-il exactement ?",
        meaning:
          language === "zh" ? "具体缺哪份材料？" : "Which one is missing?",
      },
    ],
    next_situation: "L’employé demande un document supplémentaire.",
  }),
  notebook: async () => ({ version: 0, data: null }),
  saveNotebook: async (version) => ({ version: version + 1 }),
  account: async () => ({ username: null }),
  deleteAccount: async () => ({ deleted: true }),
  review: async (_id, language) => ({
    summary:
      language === "en"
        ? "Scripted demo review. No real language assessment."
        : "这是预设演示总结，不评估真实语言水平。",
    strengths: [],
    corrections: [],
  }),
  transcribe: async () => ({
    id: "demo-transcript",
    original_text: "Je voudrais une café, s’il vous plaît.",
  }),
  synthesize: async () => tone(),
};
