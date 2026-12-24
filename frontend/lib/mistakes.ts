import type { MistakeCategory } from "./types";

/** Format of notebooks saved before mistakes became cards; kept for upgrades and exports. */
export type Mistake = {
  id: string;
  sessionId: string;
  category: MistakeCategory;
  original: string;
  suggestion: string;
  explanation: string;
  context: string;
};

export const categories: { id: MistakeCategory; zh: string; en: string }[] = [
  { id: "tense", zh: "时态与语气", en: "Tense & mood" },
  { id: "conjugation", zh: "动词变位", en: "Verb forms" },
  { id: "agreement", zh: "阴阳性与单复数", en: "Agreement" },
  { id: "article", zh: "冠词", en: "Articles" },
  { id: "preposition", zh: "介词", en: "Prepositions" },
  { id: "pronoun", zh: "代词", en: "Pronouns" },
  { id: "syntax", zh: "语序与句型", en: "Syntax" },
  { id: "vocabulary", zh: "词汇与搭配", en: "Vocabulary" },
  { id: "spelling", zh: "拼写", en: "Spelling" },
  { id: "other", zh: "其他 / 待分类", en: "Other / unclassified" },
];
