"use client";
import { useEffect, useState } from "react";
import {
  collectMemories,
  defaults,
  paceFor,
  type Notebook,
  type Memory,
  reviewMemory,
  trackPractice,
  upgradeNotebook,
} from "../lib/learning";
import { FAST_PAUSE_MS } from "../lib/silence";
import { prep, type Sheet } from "../lib/prep";
import type { SentenceCard, PracticeOptions, Session, Language, Review, Topic } from "../lib/types";
/** The errand rehearsed most recently, so the learner can come back and debrief. */
export type Outing = {
  topic: Topic;
  title: string;
  situation: string;
  at: number;
  /** Generated sheets cannot be rebuilt, so the learner's own one is kept. */
  sheet?: Sheet;
};
export const PAUSES = [FAST_PAUSE_MS, 2500, 4000];
export function useLearning(
  demo: boolean,
  session: Session | null,
  language: Language = "zh",
  userId?: string,
) {
  const prefix = demo
    ? "parlons-demo-learning"
    : userId
      ? `parlons-learning:${userId}`
      : "parlons-learning";
  const [options, setOptions] = useState<PracticeOptions>(defaults);
  const [voice, setVoice] = useState("default");
  const [levelChosen, setLevelChosen] = useState(false);
  // null until the learner picks a pause; the level decides meanwhile.
  const [chosenPause, setPauseMs] = useState<number | null>(null);
  const pauseMs = chosenPause ?? paceFor(options.level).pauseMs;
  const [outing, setOuting] = useState<Outing | null>(null);
  const [book, setBook] = useState<Notebook>({ version: 2, cards: [], seen: [] });
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(prefix) || "null");
      if (
        saved?.book &&
        Array.isArray(saved.book.cards) &&
        Array.isArray(saved.book.seen)
      )
        setBook(upgradeNotebook(saved.book));
      if (saved?.options) setOptions({ ...defaults, ...saved.options });
      setLevelChosen(Boolean(saved?.levelChosen));
      // Earlier versions always stored 2500, whether or not it had been chosen.
      const pause = saved?.chosenPause ?? (saved?.pauseMs === 2500 ? null : saved?.pauseMs);
      if (PAUSES.includes(pause)) setPauseMs(pause);
      if (saved?.outing && saved.outing.topic in prep) setOuting(saved.outing);
      if (typeof saved?.voice === "string") setVoice(saved.voice);
    } catch {
      setStorageError(
        "Saved preferences could not be read. This visit still works.",
      );
    }
    setReady(true);
  }, [prefix]);
  useEffect(() => {
    if (ready && session)
      setBook((previous) => trackPractice(collectMemories(previous, session), session));
  }, [ready, session]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(prefix, JSON.stringify({ options, voice, book, levelChosen, chosenPause, outing }));
    } catch {
      setStorageError(
        "Your browser could not save the notebook. Keep this page open or export your notes.",
      );
    }
  }, [ready, prefix, options, voice, book, levelChosen, chosenPause, outing]);
  const update = (id: string, change: Partial<Memory>) =>
    setBook((b) => ({
      ...b,
      cards: b.cards.map((c) => (c.id === id ? { ...c, ...change } : c)),
    }));
  const remove = (id: string) =>
    setBook((b) => ({ ...b, cards: b.cards.filter((c) => c.id !== id) }));
  const review = (id: string, remembered: boolean) =>
    setBook((b) => ({
      ...b,
      cards: b.cards.map((c) =>
        c.id === id ? reviewMemory(c, remembered) : c,
      ),
    }));
  const hasExpression = (text: string) =>
    book.cards.some((card) => card.accepted && card.corrected === text);
  const add = (text: string, meaning?: string, topic?: Topic) =>
    setBook((b) => ({
      ...b,
      cards: [
        {
          id: crypto.randomUUID(),
          kind: "expression",
          original: text,
          sent: text,
          corrected: text,
          explanation: meaning ||
            (language === "en" ? "An expression you saved" : "你收藏的表达"),
          prompt: "",
          ...(meaning && { meaning, meaningIn: language }),
          topic: topic || session?.topic || "daily",
          scene: (!topic && session?.options?.scene) || "",
          occurrences: 1,
          accepted: true,
          reviews: 0,
          due: Date.now(),
          created: Date.now(),
        },
        ...b.cards,
      ],
    }));
  const saveCorrection = (messageId: number) => {
    if (!session) return;
    setBook((b) => {
      const event = `${session.id}:${messageId}`;
      const message = session.messages.find((m) => m.id === messageId);
      const index = session.messages.findIndex((m) => m.id === messageId);
      const user = session.messages
        .slice(0, index)
        .reverse()
        .find((m) => m.role === "user");
      const same = (c: Memory) =>
        c.sent === user?.content && c.corrected === (message?.corrected_text || "");
      const next = b.cards.some(same)
        ? b
        : collectMemories(
            { ...b, seen: b.seen.filter((id) => id !== event) },
            session,
          );
      return {
        ...next,
        cards: next.cards.map((c) =>
          c.id === event || c.id.startsWith(`${event}#`) || same(c) ? { ...c, accepted: true } : c,
        ),
      };
    });
  };
  const saveReviewMistakes = (source: Session, result: Review) =>
    setBook((previous) => {
      const cards = [...previous.cards];
      const seen = new Set(previous.seen);
      for (const item of result.corrections) {
        const user = source.messages.find((m) => m.role === "user" && m.content.includes(item.original));
        const id = JSON.stringify(["review", source.id, item.original, item.suggestion]);
        // Seen covers deleted cards too: reviewing again must not bring them back.
        if (!user || !item.suggestion || item.suggestion === item.original || seen.has(id) || cards.some((c) => c.id === id)) continue;
        seen.add(id);
        if (cards.some((c) => c.sent === user.content && c.corrected.includes(item.suggestion))) continue;
        cards.unshift({
          id, kind: "correction", original: item.original, sent: user.content,
          corrected: user.content.replace(item.original, item.suggestion),
          focus: item.suggestion, wrong: item.original, category: item.category || "other",
          explanation: item.explanation, prompt: "", topic: source.topic,
          scene: source.options?.scene || source.topic, occurrences: 1, accepted: false,
          reviews: 0, due: Date.now(), created: Date.now(),
        });
      }
      return { ...previous, cards, seen: [...seen] };
    });
  /** Store the cue and short sentence written for each card; null keeps the learner's own text. */
  const describeCards = (ids: string[], made: (SentenceCard | null)[]) =>
    setBook((b) => ({
      ...b,
      cards: b.cards.map((card) => {
        const text = made[ids.indexOf(card.id)];
        return text
          ? { ...card, sentence: text.sentence, focus: text.focus, meaning: text.meaning,
              meaningIn: language, explanation: text.explanation || card.explanation }
          : card;
      }),
    }));
  return {
    saveReviewMistakes,
    describeCards,
    saveCorrection,
    options,
    setOptions,
    voice,
    setVoice,
    book,
    update,
    remove,
    review,
    add,
    hasExpression,
    levelChosen,
    chooseLevel: (level: PracticeOptions["level"]) => {
      setOptions((old) => ({ ...old, level }));
      setLevelChosen(true);
    },
    pauseMs,
    setPauseMs,
    outing,
    setOuting,
    storageError,
    ready,
  };
}
