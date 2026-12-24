import type { PracticeOptions, Session, Topic } from "./types";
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
  /** Last change, used to merge devices. Absent on cards saved by older versions. */
  updated?: number;
};
export type Notebook = {
  cards: Memory[];
  seen: string[];
  /** Removed card IDs with the time of removal, so another device cannot revive them. */
  deleted?: Record<string, number>;
};
const changedAt = (card: Memory) => card.updated ?? card.created;
/** Combine two devices' notebooks: the latest change to each card wins. */
export function mergeNotebooks(a: Notebook, b: Notebook): Notebook {
  const deleted: Record<string, number> = { ...a.deleted };
  for (const [id, time] of Object.entries(b.deleted || {}))
    deleted[id] = Math.max(deleted[id] || 0, time);
  const cards = new Map<string, Memory>();
  for (const card of [...a.cards, ...b.cards]) {
    const known = cards.get(card.id);
    if (!known || changedAt(card) > changedAt(known)) cards.set(card.id, card);
  }
  return {
    cards: [...cards.values()]
      .filter((card) => !(deleted[card.id] >= changedAt(card)))
      .sort((x, y) => y.created - x.created),
    seen: [...new Set([...a.seen, ...b.seen])],
    deleted,
  };
}
export function isNotebook(value: unknown): value is Notebook {
  const book = value as Notebook | null;
  return Boolean(book && Array.isArray(book.cards) && Array.isArray(book.seen));
}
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
    const match = cards.find(
      (c) =>
        c.kind === "correction" &&
        c.sent === user.content &&
        c.corrected === (message.corrected_text || ""),
    );
    if (match) {
      match.occurrences++;
      match.due = now;
      match.updated = now;
      return;
    }
    cards.unshift({
      id: event,
      kind: "correction",
      original: user.original_transcript ?? user.content,
      sent: user.content,
      corrected: message.corrected_text || "",
      explanation: message.correction,
      prompt: message.review_prompt || "换个情境，试着使用这个表达。",
      topic: session.topic,
      scene: session.options?.scene || session.topic,
      occurrences: 1,
      accepted: false,
      reviews: 0,
      due: now,
      created: now,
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
  return {
    ...card,
    accepted: true,
    reviews,
    due: now + days * 86400000,
    updated: now,
  };
}
