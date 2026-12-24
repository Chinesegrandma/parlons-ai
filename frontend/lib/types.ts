import { catalog } from "./catalog";
export type Topic = (typeof catalog)[number]["id"];
export type Language = "zh" | "en";
export type PracticeMode = "guided" | "conversation";
export type MistakeCategory = "tense" | "conjugation" | "agreement" | "article" | "preposition" | "pronoun" | "syntax" | "vocabulary" | "spelling" | "other";
export type Review = {
  summary: string;
  goal_results?: {goal:string;quote:string}[];
  strengths: { quote: string; reason: string }[];
  corrections: { original: string; suggestion: string; explanation: string; category?: MistakeCategory | null }[];
  /** Correct sentences a native speaker would phrase differently; never logged as mistakes. */
  upgrades?: { original: string; suggestion: string; explanation: string }[];
};
/** One thing to recall: a chunk inside a short sentence, cued by its meaning. */
export type SentenceCard = { focus: string; sentence: string; meaning: string; explanation: string };
export type Partner = "camille" | "noe";
export type Message = {
  partner?: Partner;
  id: number;
  role: "user" | "assistant";
  content: string;
  correction?: string | null;
  corrected_text?: string | null;
  feedback_for?: number | null;
  correction_details?: {
    original: string;
    suggestion: string;
    explanation: string;
    category?: MistakeCategory | null;
  }[];
  review_prompt?: string | null;
  original_transcript?: string | null;
  edited_transcript?: string | null;
};
export type Session = {
  id: string;
  topic: Topic;
  messages: Message[];
  options?: PracticeOptions;
  event_status?: "pending" | "introduced" | "resolved";
};
export type Health = {
  mode: "mock" | "demo" | "ai";
  speech_ready: boolean;
  stt_ready: boolean;
  mock_ai: boolean;
  private_site?: boolean;
  stream_chat?: boolean;
  realtime_stt?: boolean;
};
export type Transcript = { id: string; original_text: string };
export const topics = catalog.map((scene) => ({
  id: scene.id,
  name: scene.en,
  emoji: "✦",
}));

export type ChallengeOptions = {
  seed: number;
  custom_target?: string;
  side: "for" | "against";
  timer_seconds: 0 | 60;
};
export type PracticeOptions = {
  challenge?: ChallengeOptions | null;
  scenario_variant?: "standard" | "surprise";
  partner?: Partner;
  scene: string;
  opening?: string;
  situation: string;
  /** Who the learner talks to in their own situation, from /prepare. */
  counterpart?: string;
  goals: string[];
  level: "A1-A2" | "B1-B2" | "C1";
  focus: "fluency" | "grammar" | "natural";
  persona: "patient" | "realistic" | "challenging";
  feedback: "each_turn" | "after_session";
  explanation_language: "Chinese" | "English" | "French";
  review_targets: string[];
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
/** Learner settings that also apply to the conversation already under way. */
export type TurnSettings = Pick<PracticeOptions, "level" | "focus" | "persona">;
export type Voice = { id: string; name: string };

export type RewriteStyle = "polite" | "slang" | "natural";
export type RewriteSuggestion = { expression: string; explanation: string };

export type LookupResult = { meaning: string; example: string };
