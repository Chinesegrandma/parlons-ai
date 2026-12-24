import { expect, it } from "vitest";
import { clauseWith, dueCards, upgradeNotebook, type Memory, collectMemories, reviewMemory, trackPractice, practiceStreak, dailyLesson } from "../lib/learning";
import type { Session } from "../lib/types";
const session: Session = {
  id: "s1",
  topic: "cafe",
  messages: [
    {
      id: 1,
      role: "user",
      content: "Je voudrais une café.",
      original_transcript: "une café",
    },
    {
      id: 2,
      role: "assistant",
      content: "Bien sûr !",
      correction: "Use un café",
      corrected_text: "Je voudrais un café.",
      review_prompt: "Order a tea.",
    },
  ],
};
it("retains original and sent wording separately and creates an unconfirmed candidate", () => {
  const book = collectMemories({ cards: [], seen: [] }, session, 100);
  expect(book.cards[0]).toMatchObject({
    original: "une café",
    sent: "Je voudrais une café.",
    corrected: "Je voudrais un café.",
    accepted: false,
  });
  expect(collectMemories(book, session)).toBe(book);
  expect(collectMemories({ ...book, cards: [] }, session).cards).toHaveLength(
    0,
  );
});
it("repeated errors reset a note to due without duplicating the card", () => {
  const book = collectMemories({ cards: [], seen: [] }, session, 100);
  const repeated = collectMemories(book, { ...session, id: "s2" }, 200);
  expect(repeated.cards).toHaveLength(1);
  expect(repeated.cards[0]).toMatchObject({ occurrences: 2, due: 200 });
});
it("schedules only explicit self-checks and resets after difficulty", () => {
  const card = collectMemories({ cards: [], seen: [] }, session, 0).cards[0];
  const once = reviewMemory(card, true, 100);
  expect(once).toMatchObject({
    reviews: 1,
    due: 100 + 86400000,
    accepted: false,
  });
  expect(reviewMemory(once, true, 200).due).toBe(200 + 3 * 86400000);
  expect(reviewMemory(once, false, 300)).toMatchObject({
    reviews: 0,
    due: 300,
  });
});

it("records real turns once, retains practice history, and rotates daily lessons", () => {
  const day = new Date(2026, 10, 26, 12);
  const empty = { cards: [], seen: [] };
  const book = trackPractice(empty, session, day);
  expect(book.practiceHistory?.[0]).toMatchObject({ day: "2026-11-26", turns: 1, spokenTurns: 1 });
  expect(trackPractice(book, session, day)).toBe(book);
  expect(trackPractice(book, session, new Date(2026,10,27,12))).toBe(book);
  expect(practiceStreak(book.practiceHistory || [], day)).toBe(1);
  expect(dailyLesson(book.practiceHistory || [], day).situation).toBeTruthy();
});

it("keeps one card per mistake, with the short clause around it", () => {
  const long = "Oui, j'ai fait mon dossier il y a deux mois mais je n'ai pas reçu le argent. Je comprends pas.";
  const fixed = "Oui, j'ai fait mon dossier il y a deux mois mais je n'ai pas reçu l'argent. Je ne comprends pas.";
  const talk: Session = { id: "s9", topic: "caf", messages: [
    { id: 1, role: "user", content: long },
    { id: 2, role: "assistant", content: "Ah.", correction: "x", corrected_text: fixed, correction_details: [
      { original: "le argent", suggestion: "l'argent", explanation: "省音", category: "article" },
      { original: "Je comprends pas", suggestion: "Je ne comprends pas", explanation: "否定" },
    ] },
  ] };
  const { cards } = collectMemories({ cards: [], seen: [] }, talk, 1);
  expect(cards.map((c) => [c.wrong, c.focus, c.category]).sort()).toEqual([
    ["Je comprends pas", "Je ne comprends pas", "other"], ["le argent", "l'argent", "article"],
  ]);
  expect(clauseWith(fixed, "l'argent")).toBe("Je n'ai pas reçu l'argent.");
  expect(clauseWith(fixed, "Je ne comprends pas")).toBe("Je ne comprends pas.");
});
const saved = (id: string, extra: Partial<Memory> = {}): Memory => ({
  id, kind: "expression", original: id, sent: id, corrected: id, explanation: "意思", prompt: "",
  topic: "cafe", scene: "", occurrences: 1, accepted: true, reviews: 2, due: 0, created: 0, ...extra,
});
it("upgrades earlier notebooks without losing cards, mistakes or progress", () => {
  const mistake = { sessionId: "s", category: "article" as const, explanation: "省音", context: "Le argent et une café." };
  const old = {
    cards: [
      saved("Bonjour"), saved("Salut", { explanation: "你收藏的表达" }),
      saved("s:2", { kind: "correction", sent: "Le argent et une café.", corrected: "L'argent et un café." }),
      saved("s:4", { kind: "correction", sent: "autre", corrected: "Autre." }),
    ],
    seen: ["s:2"],
    mistakes: [
      { ...mistake, id: "a", original: "Le argent", suggestion: "L'argent" },
      { ...mistake, id: "b", original: "une café", suggestion: "un café" },
    ],
  };
  const next = upgradeNotebook(old);
  expect(next.cards.map((c) => c.id)).toEqual(["Bonjour", "Salut", "s:2", "s:2#1", "s:4"]);
  expect(next.cards.map((c) => c.reviews)).toEqual([2, 2, 2, 2, 2]);
  expect(next.cards[0].meaning).toBe("意思");
  expect(next.cards[1].meaning).toBeUndefined();
  expect(next.cards[3]).toMatchObject({ wrong: "une café", focus: "un café", category: "article" });
  expect(next.mistakes).toBe(old.mistakes);
  expect(upgradeNotebook(next)).toBe(next);
});
it("asks for at most ten sentences a day, repeated mistakes first", () => {
  const now = new Date(2026, 11, 24, 12).getTime();
  const cards = Array.from({ length: 14 }, (_, i) => saved(`c${i}`, { due: i, occurrences: i === 13 ? 3 : 1 }));
  expect(dueCards({ cards, seen: [] }, now).map((c) => c.id).slice(0, 2)).toEqual(["c13", "c0"]);
  expect(dueCards({ cards, seen: [] }, now)).toHaveLength(10);
  const some = cards.map((c, i) => (i < 4 ? reviewMemory(c, true, now) : c));
  expect(dueCards({ cards: some, seen: [] }, now)).toHaveLength(6);
});
