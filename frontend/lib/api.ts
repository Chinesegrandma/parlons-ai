import { accessToken } from "./cloud-auth";
import type {
  LookupResult,
  Health,
  Session,
  Topic,
  Transcript,
  Language,
  Partner,
  PracticeMode,
  Review,
  PracticeOptions,
  Voice,
  RewriteStyle,
  RewriteSuggestion,
} from "./types";

export class ApiError extends Error {}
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
  return new ApiError(detail);
}

const API = process.env.NEXT_PUBLIC_API_URL || "/api/backend";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await accessToken();
  const headers = new Headers(init?.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(
    `${API}${path}`,
    token ? { ...init, headers } : init,
  );
  if (!response.ok) throw await failure(response);
  return response.json() as Promise<T>;
}
const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
// Same authenticated and rate-limited endpoint as the buffered fallback.
export async function synthesizeStream(text: string, signal: AbortSignal, voice = "default") {
  const token = await accessToken();
  const response = await fetch(`${API}/speech/synthesize?stream=true`, {
    ...json({ text, voice }),
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal,
  });
  if (!response.ok) throw await failure(response);
  return response;
}
export const api = {
  health: () => request<Health>("/health"),
  session: (id: string, topic: Topic, options?: PracticeOptions) =>
    request<Session>("/sessions", json({ id, topic, options })),
  greetPartner: (id: string, partner: Partner, switchId: string) =>
    request<Session["messages"][number]>(`/sessions/${id}/partner`, json({ partner, switch_id: switchId })),
  voices: () => request<{ voices: Voice[] }>("/voices"),
  history: (id: string) => request<Session>(`/sessions/${id}`),
  chat: (
    session_id: string,
    message: string,
    transcript_id?: string,
    preferences?: { partner?: Partner; language: Language; practice_mode: PracticeMode; surprise?: boolean },
  ) =>
    request<{ reply: string; correction: string; mode: string; session?: Session }>(
      "/chat",
      json({ session_id, message, transcript_id, ...preferences }),
    ),
  assist: (session_id: string, mode: "hint" | "express" | "keywords", text: string, language: Language) =>
    request<RewriteSuggestion>("/assist", json({ session_id, mode, text, language })),
  lookup: (text: string, context: string, language: Language) =>
    request<LookupResult>("/lookup", json({ text, context, language })),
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
  transcribe: (sessionId: string, audio: Blob, signal: AbortSignal, languageCode: "fra" | "auto" = "fra") => {
    const form = new FormData();
    form.append("session_id", sessionId);
    if (languageCode === "auto") form.append("language_code", "auto");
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
  synthesize: async (text: string, signal: AbortSignal, voice = "default") => {
    const token = await accessToken();
    const response = await fetch(`${API}/speech/synthesize`, {
      ...json({ text, voice }),
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal,
    });
    if (!response.ok) throw await failure(response);
    return response.blob();
  },
};
