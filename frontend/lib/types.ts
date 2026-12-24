import { catalog } from "./catalog";
export type Topic = (typeof catalog)[number]["id"];
export type Language = "zh" | "en";
export type PracticeMode = "guided" | "conversation";
export type Review = {
  summary: string;
  strengths: { quote: string; reason: string }[];
  corrections: { original: string; suggestion: string; explanation: string }[];
};
export type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  correction?: string | null;
  corrected_text?: string | null;
  review_prompt?: string | null;
  original_transcript?: string | null;
  edited_transcript?: string | null;
};
export type Session = {
  id: string;
  topic: Topic;
  messages: Message[];
  options?: PracticeOptions;
};
export type Health = {
  mode: "mock" | "demo" | "ai";
  speech_ready: boolean;
  stt_ready: boolean;
  mock_ai: boolean;
  private_site?: boolean;
};
export type Transcript = { id: string; original_text: string };
export const topics = catalog.map((scene) => ({
  id: scene.id,
  name: scene.en,
  emoji: "✦",
}));

export type PracticeOptions = {
  scene: string;
  situation: string;
  goals: string[];
  level: "A1-A2" | "B1-B2" | "C1";
  focus: "fluency" | "grammar" | "natural";
  persona: "patient" | "realistic" | "challenging";
  feedback: "each_turn" | "after_session";
  explanation_language: "Chinese" | "English" | "French";
  review_targets: string[];
  /** Set only for a learner's own situation, from /prepare. */
  partner?: string;
  opening?: string;
  twist?: boolean;
};
export type Phrase = { fr: string; meaning: string };
export type Preparation = {
  partner: string;
  partner_label: string;
  opening: string;
  goals: string[];
  phrases: Phrase[];
  questions: Phrase[];
};
export type Outcome = "done" | "partly" | "stuck";
export type Debrief = {
  explanation: string;
  phrases: Phrase[];
  next_situation: string;
};
export type HistoryItem = {
  id: string;
  topic: Topic;
  created_at: string;
  situation: string;
  turns: number;
  reviewed: boolean;
};
export type Account = {
  username: string | null;
  usage?: { used: number; limit: number };
};
export type ChatPreferences = {
  language: Language;
  practice_mode: PracticeMode;
  level?: PracticeOptions["level"];
  focus?: PracticeOptions["focus"];
  persona?: PracticeOptions["persona"];
};
export type Voice = { id: string; name: string };

export type RewriteStyle = "polite" | "local";
export type RewriteSuggestion = { expression: string; explanation: string };
