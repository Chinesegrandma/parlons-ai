/** Progressive MP3 playback using MSE; unsupported browsers use one buffered request. */
export function canStreamMp3(): boolean {
  return typeof MediaSource !== "undefined" &&
    typeof MediaSource.isTypeSupported === "function" &&
    MediaSource.isTypeSupported("audio/mpeg");
}

type AudioSource = { url: string; ready: Promise<void>; done: Promise<void> };

function waitFor(target: EventTarget, name: string, signal: AbortSignal, action?: () => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => fail(), 15000);
    const cleanup = () => {
      clearTimeout(timeout);
      target.removeEventListener(name, ok);
      target.removeEventListener("error", fail);
      target.removeEventListener("abort", fail);
      signal.removeEventListener("abort", fail);
    };
    const ok = () => { cleanup(); resolve(); };
    const fail = () => { cleanup(); reject(new Error("Audio stream interrupted")); };
    if (signal.aborted) { fail(); return; }
    target.addEventListener(name, ok, { once: true });
    target.addEventListener("error", fail, { once: true });
    target.addEventListener("abort", fail, { once: true });
    signal.addEventListener("abort", fail, { once: true });
    try { action?.(); } catch { fail(); }
  });
}

export async function prepareAudioSource(response: Response, signal: AbortSignal): Promise<AudioSource> {
  if (!response.body || !canStreamMp3() ||
      response.headers.get("content-type")?.split(";")[0] !== "audio/mpeg") {
    return { url: URL.createObjectURL(await response.blob()), ready: Promise.resolve(), done: Promise.resolve() };
  }
  if (signal.aborted) throw new Error("Audio stream interrupted");
  const media = new MediaSource();
  const url = URL.createObjectURL(media);
  let readyResolve!: () => void;
  let readyReject!: (error: unknown) => void;
  const ready = new Promise<void>((resolve, reject) => { readyResolve = resolve; readyReject = reject; });
  // Consumers may cancel before attaching the media element.
  void ready.catch(() => {});
  const reader = response.body.getReader();
  const done = (async () => {
    try {
      await waitFor(media, "sourceopen", signal);
      const buffer = media.addSourceBuffer("audio/mpeg");
      let received = false;
      while (!signal.aborted) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value?.length) continue;
        await waitFor(buffer, "updateend", signal, () => buffer.appendBuffer(new Uint8Array(value)));
        if (!received) { received = true; readyResolve(); }
      }
      if (!received || signal.aborted) throw new Error("Empty or interrupted audio stream");
      if (media.readyState === "open") media.endOfStream();
    } catch (error) {
      readyReject(error);
      if (media.readyState === "open") {
        try { media.endOfStream("decode"); } catch { /* detached */ }
      }
      throw error;
    } finally {
      try { await reader.cancel(); } catch { /* already closed */ }
      reader.releaseLock();
    }
  })();
  void done.catch(() => {});
  return { url, ready, done };
}
