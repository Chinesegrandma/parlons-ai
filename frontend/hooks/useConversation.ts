"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api, ApiError, chatStream } from "../lib/api";
import {
  topics,
  type Session,
  type Message,
  type PracticeOptions,
  type Topic,
  type Transcript,
  type Language,
  type Partner,
  type PracticeMode,
  type TurnSettings,
} from "../lib/types";

const STORAGE_KEY = "parlons-session";
function storedSession(
  storageKey: string,
): { id: string; topic: Topic } | null {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    return saved &&
      typeof saved.id === "string" &&
      topics.some((t) => t.id === saved.topic)
      ? saved
      : null;
  } catch {
    return null;
  }
}
function saveSession(id: string, topic: Topic, storageKey: string) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ id, topic }));
  } catch {
    // Storage may be disabled. The current session still works in memory.
  }
}
export function useConversation(
  client = api,
  storageKey = STORAGE_KEY,
  autoStart = true,
) {
  const [session, setSession] = useState<Session | null>(null);
  const [input, setInput] = useState("");
  const [transcript, setTranscript] = useState<Transcript | null>(null);
  const [busy, setBusy] = useState(autoStart);
  const [error, setError] = useState("");
  const [streamText, setStreamText] = useState("");
  const [pendingUser, setPendingUser] = useState<Message | null>(null);
  // Pending messages are presentation-only. Never pass temporary IDs to the learning book or API.
  const visibleMessages = useMemo(() => {
    const committed = session?.messages ?? [];
    if (!pendingUser) return committed;
    return [...committed, pendingUser, ...(streamText ? [{
      id: -2, role: "assistant" as const, content: streamText,
      partner: pendingUser.partner,
    }] : [])];
  }, [session, pendingUser, streamText]);
  const chatAbort = useRef<AbortController | null>(null);
  const generation = useRef(0);
  // Learner messages whose correction could not be produced: never present them as error-free.
  const [uncheckedIds, setUncheckedIds] = useState<number[]>([]);
  const sending = useRef(false);

  const start = useCallback(
    async (topic?: Topic, options?: PracticeOptions) => {
      chatAbort.current?.abort();
      setStreamText("");
      setPendingUser(null);
      const current = ++generation.current;
      const saved = topic ? null : storedSession(storageKey);
      const selection = saved || {
        id: crypto.randomUUID(),
        topic: topic || "daily",
      };
      // Save before the request: retries, refreshes and StrictMode reuse the same ID.
      saveSession(selection.id, selection.topic, storageKey);
      setBusy(true);
      setSession(null);
      setError("");
      setInput("");
      setTranscript(null);
      try {
        const result = options
          ? await client.session(selection.id, selection.topic, options)
          : await client.session(selection.id, selection.topic);
        if (current === generation.current) {
          setSession(result);
          return result;
        }
      } catch {
        if (current === generation.current)
          setError("无法载入会话，请重试。 / Unable to load conversation.");
      } finally {
        if (current === generation.current) setBusy(false);
      }
    },
    [client, storageKey],
  );

  useEffect(() => {
    if (autoStart) void start();
    const activeGeneration = generation;
    return () => {
      activeGeneration.current++;
      chatAbort.current?.abort();
    };
  }, [start, autoStart]);

  const switchAttempt = useRef<{session: string; partner: Partner; id: string} | null>(null);
  async function greetPartner(partner: Partner) {
    if (!session || busy || sending.current) return;
    const current = generation.current;
    let attempt = switchAttempt.current;
    if (!attempt || attempt.session !== session.id || attempt.partner !== partner) {
      attempt = {session: session.id, partner, id: crypto.randomUUID()};
      switchAttempt.current = attempt;
    }
    sending.current = true;
    setBusy(true);
    setError("");
    try {
      const message = await client.greetPartner(session.id, partner, attempt.id);
      if (current !== generation.current) return;
      switchAttempt.current = null;
      setSession(previous => previous && !previous.messages.some(m => m.id === message.id)
        ? {...previous, messages: [...previous.messages, message]} : previous);
      return message.content;
    } catch {
      if (current === generation.current) setError("切换失败，请重试。 / Please try switching again.");
    } finally {
      sending.current = false;
      if (current === generation.current) setBusy(false);
    }
  }

  async function send(override?: {
    text: string;
    transcriptId?: string | null;
    originalTranscript?: string;
    language?: Language;
    partner?: Partner;
    practice_mode?: PracticeMode;
    surprise?: boolean;
    settings?: Partial<TurnSettings>;
    streaming?: boolean;
    onEarlyReply?: (text: string) => void;
  }): Promise<string | null> {
    if (
      !session ||
      !(override?.text ?? input).trim() ||
      busy ||
      sending.current
    )
      return null;
    sending.current = true;
    const current = generation.current;
    const value = override?.text ?? input; // Keep edited text separately from the immutable transcript.
    // null explicitly detaches an AI suggestion from an unrelated voice transcript.
    const transcriptId = override?.transcriptId === null ? undefined : override?.transcriptId ?? transcript?.id;
    const sentTranscript = transcriptId
      ? (transcript?.id === transcriptId ? transcript : {
          id: transcriptId,
          original_text: override?.originalTranscript ?? value,
        })
      : null;
    // Show the submitted turn immediately without treating it as persisted history.
    setPendingUser({
      id: -1, role: "user", content: value, partner: override?.partner,
    });
    setStreamText("");
    setInput("");
    setTranscript(null);
    setBusy(true);
    setError("");
    const started = performance.now();
    try {
      const preferences = override?.language
        ? {
            language: override.language,
            ...(override.partner && {partner: override.partner}),
            ...override.settings,
            practice_mode: override.practice_mode || ("guided" as PracticeMode),
            ...(override.surprise === undefined ? {} : {surprise: override.surprise}),
          }
        : undefined;
      const abort = new AbortController();
      chatAbort.current = abort;
      let feedbackFailed = false;
      const result = override?.streaming && client === api
        ? await chatStream(session.id, value, transcriptId, preferences, abort.signal,
            text => { if (current === generation.current) setStreamText(text); },
            text => {
              if (current !== generation.current) return;
              setStreamText(text);
              override.onEarlyReply?.(text);
            },
          )
        : preferences
        ? await client.chat(
            session.id,
            value,
            transcriptId,
            preferences,
          )
        : await client.chat(
            session.id,
            value,
            transcriptId,
          );
      feedbackFailed = "feedback_pending_failed" in result && Boolean(result.feedback_pending_failed);
      // The live API returns committed history; older servers and demo mode retain compatibility.
      const updated = result.session ?? await client.history(session.id);
      console.debug("[Parlons latency] chat_ms", Math.round(performance.now() - started));
      if (current !== generation.current) return null;
      setSession(updated);
      const checked = [...updated.messages].reverse().find((message) => message.role === "user");
      if (feedbackFailed && checked) setUncheckedIds((ids) => [...ids, checked.id]);
      setPendingUser(null);
      setStreamText("");
      return result.reply;
    } catch (error) {
      if (current === generation.current) {
        // A failed request must not leave a phantom sent message or lose the draft.
        setPendingUser(null);
        setStreamText("");
        setInput(value);
        setTranscript(sentTranscript);
        setError(
          (error instanceof ApiError ? `${error.message} ` : "") +
            "回复失败，草稿已保留。请检查会话记录后再重试。 / Reply failed; draft retained.",
        );
      }
      return null;
    } finally {
      sending.current = false;
      if (current === generation.current) {
        setBusy(false);
        setStreamText("");
      }
    }
  }

  function acceptTranscript(value: Transcript) {
    setTranscript(value);
    setInput(value.original_text);
  }
  function discard() {
    setInput("");
    setTranscript(null);
  }
  return {
    session,
    visibleMessages,
    uncheckedIds,
    streamText,
    input,
    setInput,
    transcript,
    busy,
    error,
    setError,
    start,
    send,
    greetPartner,
    acceptTranscript,
    discard,
  };
}
