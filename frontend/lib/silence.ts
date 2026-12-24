/** Local voice activity detection. No audio is sent until a completed turn exists. */
let prepared: AudioContext | null = null;
export function prepareSilence() {
  const AudioContextClass =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass)
    throw new Error("Automatic turn detection is unavailable");
  prepared ||= new AudioContextClass();
  void prepared.resume().catch(() => {});
}
export function releaseSilence() {
  const old = prepared;
  prepared = null;
  if (old && old.state !== "closed") void old.close().catch(() => {});
}
// The fast setting: short or hesitant turns keep the full pause, fluent longer ones end sooner.
export const FAST_PAUSE_MS = 1400;
export function endSilenceMs(voiced: number, longestPause: number): number {
  return voiced >= 1800 && longestPause < 550 ? 1100 : FAST_PAUSE_MS;
}
const MIN_THRESHOLD = 0.015; // Quiet room.
const MAX_THRESHOLD = 0.05; // Never demand shouting, however loud the room is.
const MIN_SPEECH_MS = 300;
/**
 * onEnd: the learner spoke, then paused for pauseMs.
 * onIdle: nothing has been said for idleMs; still listening, so offer help.
 * onEmpty: nothing was said for emptyMs; stop before recording a minute of silence.
 */
export function watchSilence(
  stream: MediaStream,
  onEnd: () => void,
  onEmpty: () => void,
  {
    pauseMs = 2500,
    idleMs = 12000,
    emptyMs = 55000,
    onIdle = () => {},
  }: {
    pauseMs?: number;
    idleMs?: number;
    emptyMs?: number;
    onIdle?: () => void;
  } = {},
) {
  prepareSilence();
  const context = prepared!;
  const analyser = context.createAnalyser();
  analyser.fftSize = 1024;
  const source = context.createMediaStreamSource(stream);
  source.connect(analyser); // Deliberately never connected to speakers.
  const samples = new Float32Array(analyser.fftSize);
  const started = performance.now();
  let lastVoice = started,
    voiced = 0,
    longestPause = 0,
    previous = started,
    done = false,
    idle = false,
    // Background level: drops at once when it gets quieter, rises only slowly, so
    // a steady café hum is learned while the learner's own voice is not.
    floor = Infinity,
    frame = 0;
  void context.resume().catch(() => {
    if (done) return;
    cleanup();
    onEmpty();
  });
  function cleanup() {
    if (done) return;
    done = true;
    cancelAnimationFrame(frame);
    source.disconnect();
  }
  function tick() {
    if (done) return;
    const now = performance.now();
    analyser.getFloatTimeDomainData(samples);
    const rms = Math.sqrt(
      samples.reduce((sum, value) => sum + value * value, 0) / samples.length,
    );
    const elapsed = Math.min(now - previous, 100);
    if (now - started < 300)
      floor = Math.max(floor === Infinity ? 0 : floor, rms);
    else if (rms < floor) floor = rms;
    else floor += (rms - floor) * (1 - Math.exp(-elapsed / 8000));
    const threshold = Math.min(
      MAX_THRESHOLD,
      Math.max(MIN_THRESHOLD, floor * 2.5),
    );
    if (rms > threshold) {
      if (voiced > 0) longestPause = Math.max(longestPause, now - lastVoice);
      voiced += elapsed;
      lastVoice = now;
    } else if (voiced < MIN_SPEECH_MS) {
      // A door or a cough is forgotten instead of adding up to "speech".
      voiced = Math.max(0, voiced - elapsed / 2);
    }
    previous = now;
    const needed =
      pauseMs === FAST_PAUSE_MS ? endSilenceMs(voiced, longestPause) : pauseMs;
    if (voiced >= MIN_SPEECH_MS && now - lastVoice >= needed) {
      cleanup();
      onEnd();
      return;
    }
    if (voiced < MIN_SPEECH_MS && !idle && now - started >= idleMs) {
      idle = true;
      onIdle();
    }
    if (voiced < MIN_SPEECH_MS && now - started >= emptyMs) {
      if (done) return;
      cleanup();
      onEmpty();
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
  return cleanup;
}
