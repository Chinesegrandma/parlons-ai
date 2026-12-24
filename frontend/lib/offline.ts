import { scoped } from "./scope";
import type { Phrase } from "./types";

/** What public/offline.html needs to show a cheat sheet without a connection. */
export type OfflineSheet = {
  title: string;
  savedAt: number;
  sections: { heading: string; lines: Phrase[] }[];
  bring: { heading: string; items: string[] };
};
const KEY = "parlons-sheets";
/** Kept in step with public/offline.html. */
export const AUDIO_CACHE = "parlons-audio-v1";
export const audioKey = (text: string) =>
  `/offline-audio/${encodeURIComponent(text)}`;

export function offlineSheets(): OfflineSheet[] {
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(scoped(KEY)) || "[]",
    );
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
/** Throws when storage is full or blocked, so the caller never claims success. */
export function saveOfflineSheet(sheet: OfflineSheet) {
  const others = offlineSheets().filter((item) => item.title !== sheet.title);
  localStorage.setItem(
    scoped(KEY),
    JSON.stringify([sheet, ...others].slice(0, 20)),
  );
}
export async function saveOfflineAudio(text: string, audio: Blob) {
  const cache = await caches.open(AUDIO_CACHE);
  await cache.put(
    audioKey(text),
    new Response(audio, {
      headers: { "Content-Type": audio.type || "audio/mpeg" },
    }),
  );
}
export async function hasOfflineAudio(text: string) {
  const cache = await caches.open(AUDIO_CACHE);
  return Boolean(await cache.match(audioKey(text)));
}
/** Used when signing out, so the next person on this device finds nothing. */
export async function clearOffline() {
  try {
    localStorage.removeItem(scoped(KEY));
    if (typeof caches !== "undefined") await caches.delete(AUDIO_CACHE);
  } catch {
    // Storage is unavailable, so nothing was saved either.
  }
}
