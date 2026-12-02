import { realtimeToken } from "./api";

export type LiveSTT = {
  finish: () => Promise<string>;
  close: () => void;
  sentAudio: () => boolean;
};

const supportedRates = [8000, 16000, 22050, 24000, 44100, 48000];

export function supportsRealtime(): boolean {
  return typeof WebSocket !== "undefined" && typeof AudioContext !== "undefined";
}

export function pcmBase64(samples: Float32Array): string {
  const bytes = new Uint8Array(samples.length * 2);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < samples.length; i++) {
    const sample = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(i * 2, sample < 0 ? sample * 32768 : sample * 32767, true);
  }
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** One bounded provider connection per recording; no persistent microphone. */
export function openRealtime(
  mic: MediaStream, sessionId: string, language: "fra" | "auto",
  onPartial: (text: string) => void,
): LiveSTT {
  const context = new AudioContext();
  if (!supportedRates.includes(context.sampleRate)) {
    void context.close();
    throw new Error("Unsupported sample rate");
  }
  const input = context.createMediaStreamSource(mic);
  // A small bounded PCM buffer. The node is muted; microphone audio is never played.
  const node = context.createScriptProcessor(4096, 1, 1);
  const mute = context.createGain();
  mute.gain.value = 0;
  const abort = new AbortController();
  const segments: string[] = [];
  let queue: string[] = [];
  let lastFrame: string | null = null;
  let ws: WebSocket | undefined;
  let ready = false, closed = false, sent = false, finishing = false, committed = false;
  let failure: Error | undefined;
  let resolve!: (text: string) => void;
  let reject!: (error: Error) => void;
  const completed = new Promise<string>((ok, fail) => { resolve = ok; reject = fail; });
  void completed.catch(() => {});
  let finalTimer: ReturnType<typeof setTimeout> | undefined;
  const connectTimer = setTimeout(() => fail("Realtime connection timed out"), 5000);

  function stopCapture() {
    node.onaudioprocess = null;
    try { input.disconnect(); node.disconnect(); mute.disconnect(); } catch { /* detached */ }
    if (context.state !== "closed") void context.close().catch(() => {});
  }
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(connectTimer);
    clearTimeout(finalTimer);
    abort.abort();
    queue = [];
    lastFrame = null;
    stopCapture();
    if (ws) {
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      ws.close();
    }
    reject(failure || new Error("Realtime recording closed"));
  }
  function fail(message: string) {
    failure = new Error(message);
    close();
  }
  function send(frame: string, commit = false) {
    if (closed || !ready || ws?.readyState !== WebSocket.OPEN) return;
    if (ws.bufferedAmount > 2 * 1024 * 1024) { fail("Realtime connection overloaded"); return; }
    try {
      ws.send(JSON.stringify({ message_type: "input_audio_chunk",
        audio_base_64: frame, sample_rate: context.sampleRate, commit }));
      if (frame) sent = true;
    } catch { fail("Realtime audio send failed"); }
  }
  function flush() {
    for (const frame of queue) send(frame);
    queue = [];
    if (finishing && !committed && !closed) {
      committed = true;
      send(lastFrame || "", true);
      lastFrame = null;
    }
  }
  node.onaudioprocess = (event) => {
    if (closed || finishing) return;
    const frame = pcmBase64(event.inputBuffer.getChannelData(0));
    if (lastFrame) {
      if (ready) send(lastFrame);
      else {
        queue.push(lastFrame);
        if (queue.length > 100) { fail("Realtime connection timed out"); return; }
      }
    }
    lastFrame = frame;
  };
  input.connect(node);
  node.connect(mute);
  mute.connect(context.destination);
  void context.resume().catch(() => fail("Audio capture unavailable"));
  void realtimeToken(sessionId, abort.signal).then(({ token }) => {
    if (closed) return;
    const url = new URL("wss://api.elevenlabs.io/v1/speech-to-text/realtime");
    url.searchParams.set("token", token);
    url.searchParams.set("model_id", "scribe_v2_realtime");
    url.searchParams.set("audio_format", "pcm_" + context.sampleRate);
    url.searchParams.set("commit_strategy", "manual");
    if (language === "fra") url.searchParams.set("language_code", "fra");
    ws = new WebSocket(url);
    ws.onmessage = (event) => {
      if (closed) return;
      try {
        const value = JSON.parse(String(event.data));
        if (value.message_type === "session_started") {
          ready = true;
          clearTimeout(connectTimer);
          flush();
        } else if (value.message_type === "partial_transcript" && typeof value.text === "string") {
          onPartial([...segments, value.text].filter(Boolean).join(" "));
        } else if (value.message_type === "committed_transcript" && typeof value.text === "string") {
          if (value.text.trim()) segments.push(value.text);
          onPartial(segments.join(" "));
          if (finishing && committed) {
            const text = segments.join(" ");
            if (!text.trim() || text.length > 2000) { fail("Invalid final transcript"); return; }
            resolve(text);
            close();
          }
        } else if (value.error || /error|limited|quota|failed|exceeded/.test(value.message_type || "")) {
          fail("Realtime provider unavailable");
        }
      } catch { fail("Invalid realtime response"); }
    };
    ws.onerror = () => fail("Realtime connection failed");
    ws.onclose = () => fail("Realtime connection closed");
  }).catch(() => fail("Realtime token unavailable"));

  return {
    sentAudio: () => sent,
    close,
    finish: () => {
      if (closed) return Promise.reject(failure || new Error("Realtime recording closed"));
      if (!finishing) {
        finishing = true;
        stopCapture();
        finalTimer = setTimeout(() => fail("Final transcript timed out"), 5000);
        if (ready) flush();
      }
      return completed;
    },
  };
}
