import type {
  Health,
  Session,
  Topic,
  Transcript,
  Language,
  ChatPreferences,
  Preparation,
  Phrase,
  Debrief,
  Outcome,
  HistoryItem,
  Account,
  Review,
  PracticeOptions,
  Voice,
  RewriteStyle,
  RewriteSuggestion,
} from "./types";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status = 0,
  ) {
    super(message);
  }
}
async function failure(response: Response): Promise<ApiError> {
  let detail = `Request failed (${response.status})`;
  try {
    const body: unknown = await response.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "detail" in body &&
      typeof body.detail === "string" &&
      body.detail.length <= 500
    )
      detail = body.detail;
  } catch {
    /* Non-JSON proxy errors use the HTTP status fallback. */
  }
  // The sign-in expired: the gateway answers 401 only for that reason.
  if (response.status === 401 && detail === "Login required")
    window.location.assign("/auth/login");
  return new ApiError(detail, response.status);
}

const API = process.env.NEXT_PUBLIC_API_URL || "/api/backend";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, init);
  if (!response.ok) throw await failure(response);
  return response.json() as Promise<T>;
}
const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
export const api = {
  health: () => request<Health>("/health"),
  session: (id: string, topic: Topic, options?: PracticeOptions) =>
    request<Session>("/sessions", json({ id, topic, options })),
  voices: () => request<{ voices: Voice[] }>("/voices"),
  history: (id: string) => request<Session>(`/sessions/${id}`),
  chat: (
    session_id: string,
    message: string,
    transcript_id?: string,
    preferences?: ChatPreferences,
  ) =>
    request<{ reply: string; correction: string; mode: string }>(
      "/chat",
      json({ session_id, message, transcript_id, ...preferences }),
    ),
  rewrite: (text: string, style: RewriteStyle, language: Language) =>
    request<RewriteSuggestion>("/rewrite", json({ text, style, language })),
  translate: (text: string, language: Language, signal?: AbortSignal) =>
    request<{ translation: string }>("/translate", {
      ...json({ text, language }),
      signal,
    }),
  review: (id: string, language: Language, signal?: AbortSignal) =>
    request<Review>(`/sessions/${id}/review`, {
      ...json({ language }),
      signal,
    }),
  savedReview: (id: string) => request<Review>(`/sessions/${id}/review`),
  sessions: () => request<{ sessions: HistoryItem[] }>("/sessions"),
  deleteSession: (id: string) =>
    request<{ deleted: boolean }>(`/sessions/${id}/delete`, { method: "POST" }),
  help: (
    session_id: string,
    wanted: string,
    level: PracticeOptions["level"],
    language: Language,
  ) =>
    request<{ suggestions: Phrase[] }>(
      "/help",
      json({ session_id, wanted, level, language }),
    ),
  prepare: (
    situation: string,
    level: PracticeOptions["level"],
    language: Language,
  ) => request<Preparation>("/prepare", json({ situation, level, language })),
  debrief: (body: {
    topic: Topic;
    situation: string;
    outcome: Outcome;
    notes: string;
    level: PracticeOptions["level"];
    language: Language;
  }) => request<Debrief>("/debrief", json(body)),
  notebook: () => request<{ version: number; data: unknown }>("/notebook"),
  saveNotebook: (version: number, data: unknown) =>
    request<{ version: number }>("/notebook", json({ version, data })),
  account: () => request<Account>("/account"),
  deleteAccount: (password: string) =>
    request<{ deleted: boolean }>("/account/delete", json({ password })),
  transcribe: (sessionId: string, audio: Blob, signal: AbortSignal) => {
    const form = new FormData();
    form.append("session_id", sessionId);
    form.append(
      "file",
      audio,
      audio.type.includes("mp4") ? "recording.m4a" : "recording.webm",
    );
    return request<Transcript>("/speech/transcribe", {
      method: "POST",
      body: form,
      signal,
    });
  },
  synthesize: async (
    text: string,
    signal: AbortSignal,
    voice = "default",
    // Fixed study phrases only: the server may keep and replay their audio.
    reusable = false,
  ) => {
    const response = await fetch(`${API}/speech/synthesize`, {
      ...json(reusable ? { text, voice, reusable } : { text, voice }),
      signal,
    });
    if (!response.ok) throw await failure(response);
    return response.blob();
  },
};
