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
} from "../lib/learning";
import { FAST_PAUSE_MS } from "../lib/silence";
import { collectMistakes } from "../lib/mistakes";
import { prep, type Sheet } from "../lib/prep";
import type { PracticeOptions, Session, Language, Review, Topic } from "../lib/types";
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
  const [book, setBook] = useState<Notebook>({ cards: [], seen: [] });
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
        setBook(saved.book);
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
      setBook((previous) => trackPractice(collectMistakes(collectMemories(previous, session), session), session));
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
          prompt:
            language === "en"
              ? "Use this expression in a new situation."
              : "换个情境，用这个表达说一句话。",
          topic: topic || session?.topic || "daily",
          scene: (!topic && session?.options?.scene) || "我的表达",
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
      const existing = b.cards.find(
        (c) =>
          c.sent === user?.content &&
          c.corrected === (message?.corrected_text || ""),
      );
      const next = existing
        ? b
        : collectMemories(
            { ...b, seen: b.seen.filter((id) => id !== event) },
            session,
          );
      return {
        ...next,
        cards: next.cards.map((c) =>
          c.id === (existing?.id || event) ? { ...c, accepted: true } : c,
        ),
      };
    });
  };
  const saveReviewMistakes = (source: Session, result: Review) =>
    setBook((previous) => {
      const updated = collectMistakes(previous, source, result);
      const cards = [...updated.cards];
      for (const item of result.corrections) {
        const user = source.messages.find(m => m.role === "user" && m.content.includes(item.original));
        if (!user || !item.suggestion || item.suggestion === item.original) continue;
        if (cards.some(c => c.corrected === item.suggestion && c.sent === item.original)) continue;
        if (cards.some(c => c.sent === user.content && c.corrected.includes(item.suggestion))) continue;
        cards.unshift({ id: JSON.stringify(["review",source.id,item.original,item.suggestion]), kind:"correction", original:item.original, sent:item.original, corrected:item.suggestion, explanation:item.explanation, prompt:language==="zh"?"换个情境，试着说出正确的表达。":"Use the corrected expression in a new situation.", topic:source.topic, scene:source.options?.scene || source.topic, occurrences:1, accepted:false, reviews:0, due:Date.now(), created:Date.now() });
      }
      return {...updated,cards};
    });
  const removeMistake = (id: string) =>
    setBook((previous) => ({
      ...previous,
      mistakes: (previous.mistakes || []).filter((item) => item.id !== id),
      ignoredMistakes: [...(previous.ignoredMistakes || []), id],
    }));
  return {
    saveReviewMistakes,
    removeMistake,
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
