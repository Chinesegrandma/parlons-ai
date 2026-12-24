"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  collectMemories,
  defaults,
  isNotebook,
  mergeNotebooks,
  type Notebook,
  type Memory,
  reviewMemory,
} from "../lib/learning";
import { api, ApiError } from "../lib/api";
import type { Sheet } from "../lib/prep";
import { accountId, readScoped, scoped } from "../lib/scope";
import type {
  Language,
  PracticeOptions,
  Review,
  Session,
  Topic,
} from "../lib/types";

export type Outing = {
  topic: Topic;
  title: string;
  situation: string;
  at: number;
  /** Kept only for a learner's own situation; other sheets ship with the app. */
  sheet?: Sheet;
};
type Settings = {
  options: PracticeOptions;
  voice: string;
  /** False until the learner has told us their level. */
  levelChosen: boolean;
  /** How long a pause ends a turn in conversation mode. */
  pauseMs: number;
  outing: Outing | null;
  /** Last change, so the newest device's settings win. */
  settingsAt: number;
};
export const PAUSES = [1500, 2500, 4000] as const;
const initial: Settings = {
  options: defaults,
  voice: "default",
  levelChosen: false,
  pauseMs: 2500,
  outing: null,
  settingsAt: 0,
};
type Saved = Partial<Settings> & { book?: unknown };
function readSettings(saved: Saved | null): Settings {
  return {
    options: { ...defaults, ...(saved?.options || {}) },
    voice: typeof saved?.voice === "string" ? saved.voice : "default",
    levelChosen: saved?.levelChosen === true,
    pauseMs: PAUSES.some((value) => value === saved?.pauseMs)
      ? saved!.pauseMs!
      : initial.pauseMs,
    outing:
      saved?.outing && typeof saved.outing.at === "number"
        ? saved.outing
        : null,
    settingsAt: typeof saved?.settingsAt === "number" ? saved.settingsAt : 0,
  };
}
const reviewCardId = (sessionId: string, item: Review["corrections"][number]) =>
  `review:${sessionId}:${item.original}→${item.suggestion}`;

export function useLearning(
  demo: boolean,
  session: Session | null,
  language: Language = "zh",
) {
  const prefix = demo ? "parlons-demo-learning" : "parlons-learning";
  const [settings, setSettings] = useState<Settings>(initial);
  const [book, setBook] = useState<Notebook>({ cards: [], seen: [] });
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [account, setAccount] = useState("");
  const [syncReady, setSyncReady] = useState(false);
  const [syncError, setSyncError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const version = useRef(0);
  const synced = useRef("");

  useEffect(() => {
    try {
      const saved = JSON.parse(readScoped(prefix) || "null") as Saved | null;
      if (isNotebook(saved?.book)) setBook(saved.book);
      setSettings(readSettings(saved));
    } catch {
      setStorageError(
        "Saved preferences could not be read. This visit still works.",
      );
    }
    if (!demo) setAccount(accountId());
    setReady(true);
  }, [prefix, demo]);
  useEffect(() => {
    if (ready && session)
      setBook((previous) => collectMemories(previous, session));
  }, [ready, session]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        scoped(prefix),
        JSON.stringify({ ...settings, book }),
      );
    } catch {
      setStorageError(
        "Your browser could not save the notebook. Keep this page open or export your notes.",
      );
    }
  }, [ready, prefix, settings, book]);

  // Accounts keep the notebook on the server too, so a new phone or address has it.
  const pull = useCallback(async () => {
    const remote = await api.notebook();
    version.current = remote.version;
    synced.current = remote.data ? JSON.stringify(remote.data) : "";
    const saved = remote.data as Saved | null;
    if (saved && isNotebook(saved.book)) {
      const incoming = saved.book;
      setBook((local) => mergeNotebooks(local, incoming));
    }
    if (saved) {
      const incoming = readSettings(saved);
      setSettings((local) =>
        incoming.settingsAt > local.settingsAt ? incoming : local,
      );
    }
  }, []);
  useEffect(() => {
    if (!ready || !account) return;
    let active = true;
    pull()
      .then(() => active && setSyncReady(true))
      .catch(() => active && setSyncError(true));
    return () => {
      active = false;
    };
  }, [ready, account, pull]);
  useEffect(() => {
    if (!syncReady) return;
    const data = { ...settings, book };
    const serialized = JSON.stringify(data);
    if (serialized === synced.current) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const saved = await api.saveNotebook(version.current, data);
        version.current = saved.version;
        synced.current = serialized;
        if (active) setSyncError(false);
      } catch (error) {
        if (error instanceof ApiError && error.status === 409) {
          // Another device saved first: merge its copy, then save the result.
          await pull()
            .then(() => active && setAttempt((value) => value + 1))
            .catch(() => active && setSyncError(true));
        } else if (active) setSyncError(true);
      }
    }, 1500);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [syncReady, settings, book, attempt, pull]);

  const change = (value: Partial<Settings>) =>
    setSettings((current) => ({
      ...current,
      ...value,
      settingsAt: Date.now(),
    }));
  const update = (id: string, value: Partial<Memory>) =>
    setBook((b) => ({
      ...b,
      cards: b.cards.map((c) =>
        c.id === id ? { ...c, ...value, updated: Date.now() } : c,
      ),
    }));
  const remove = (id: string) =>
    setBook((b) => ({
      ...b,
      cards: b.cards.filter((c) => c.id !== id),
      deleted: { ...b.deleted, [id]: Date.now() },
    }));
  const review = (id: string, remembered: boolean) =>
    setBook((b) => ({
      ...b,
      cards: b.cards.map((c) =>
        c.id === id ? reviewMemory(c, remembered) : c,
      ),
    }));
  const newCard = (card: Partial<Memory> & { corrected: string }): Memory => ({
    id: crypto.randomUUID(),
    kind: "expression",
    original: card.corrected,
    sent: card.corrected,
    explanation: language === "en" ? "An expression you saved" : "你收藏的表达",
    prompt:
      language === "en"
        ? "Use this expression in a new situation."
        : "换个情境，用这个表达说一句话。",
    topic: session?.topic || "daily",
    scene: session?.options?.scene || "我的表达",
    occurrences: 1,
    accepted: true,
    reviews: 0,
    due: Date.now(),
    created: Date.now(),
    ...card,
  });
  const add = (text: string, explanation?: string, topic?: Topic) =>
    setBook((b) =>
      b.cards.some((c) => c.accepted && c.corrected === text)
        ? b
        : {
            ...b,
            cards: [
              newCard({
                corrected: text,
                ...(explanation ? { explanation } : {}),
                ...(topic ? { topic } : {}),
              }),
              ...b.cards,
            ],
          },
    );
  const hasExpression = (text: string) =>
    book.cards.some((c) => c.accepted && c.corrected === text);
  const saveReview = (
    items: Review["corrections"],
    source: { id: string; topic: Topic },
  ) => {
    setBook((b) => {
      const known = new Set(b.cards.map((c) => c.id));
      const added = items
        .filter((item) => !known.has(reviewCardId(source.id, item)))
        .map((item) =>
          newCard({
            id: reviewCardId(source.id, item),
            topic: source.topic,
            kind: "correction",
            original: item.original,
            sent: item.original,
            corrected: item.suggestion,
            explanation: item.explanation,
          }),
        );
      return added.length ? { ...b, cards: [...added, ...b.cards] } : b;
    });
  };
  const isReviewSaved = (
    item: Review["corrections"][number],
    sessionId: string,
  ) => book.cards.some((card) => card.id === reviewCardId(sessionId, item));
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
          c.id === (existing?.id || event)
            ? { ...c, accepted: true, updated: Date.now() }
            : c,
        ),
      };
    });
  };
  return {
    saveCorrection,
    saveReview,
    isReviewSaved,
    options: settings.options,
    setOptions: (options: PracticeOptions) =>
      change({
        options,
        levelChosen:
          settings.levelChosen || options.level !== settings.options.level,
      }),
    chooseLevel: (level: PracticeOptions["level"]) =>
      change({ options: { ...settings.options, level }, levelChosen: true }),
    levelChosen: settings.levelChosen,
    voice: settings.voice,
    setVoice: (voice: string) => change({ voice }),
    pauseMs: settings.pauseMs,
    setPauseMs: (pauseMs: number) => change({ pauseMs }),
    outing: settings.outing,
    setOuting: (outing: Outing | null) => change({ outing }),
    book,
    update,
    remove,
    review,
    add,
    hasExpression,
    account,
    syncError,
    storageError,
    ready,
  };
}
