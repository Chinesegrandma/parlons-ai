"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, synthesizeStream } from "../lib/api";
import { canStreamMp3, prepareAudioSource } from "../lib/streamAudio";

export function useSpeech(client = api, voice = "default", slowByDefault = false) {
  const [autoplay, setAutoplay] = useState(true);
  // null until the learner chooses; the level decides meanwhile.
  const [chosenSlow, setSlow] = useState<boolean | null>(null);
  const slow = chosenSlow ?? slowByDefault;
  const [notice, setNotice] = useState("");
  const [working, setWorking] = useState(false);
  const reusable = useRef<HTMLAudioElement | null>(null);
  const completion = useRef<((success: boolean) => void) | null>(null);
  const [blocked, setBlocked] = useState(false);
  const player = useRef<HTMLAudioElement | null>(null);
  const objectUrl = useRef<string | null>(null);
  const controller = useRef<AbortController | null>(null);
  const generation = useRef(0);
  const rate = useRef(1);
  const explicitRate = useRef<0.8 | 1 | null>(null);
  const autoplayEnabled = useRef(true);

  const stop = useCallback(() => {
    completion.current?.(false);
    completion.current = null;
    setWorking(false);
    explicitRate.current = null;
    generation.current++;
    controller.current?.abort();
    controller.current = null;
    if (player.current) {
      player.current.onended = null;
      player.current.onerror = null;
      player.current.pause();
      player.current.removeAttribute("src");
      player.current = null;
    }
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = null;
    setBlocked(false);
  }, []);

  useEffect(() => {
    try {
      autoplayEnabled.current =
        localStorage.getItem("parlons-autoplay") !== "false";
      setAutoplay(autoplayEnabled.current);
      const saved = localStorage.getItem("parlons-slow");
      setSlow(saved === null ? null : saved === "true");
    } catch {
      // Preferences remain usable for this page when storage is unavailable.
    }
    return stop;
  }, [stop]);

  useEffect(() => {
    rate.current = slow ? 0.8 : 1;
    if (player.current && explicitRate.current === null)
      player.current.playbackRate = rate.current;
  }, [slow]);

  function preference(key: string, value: boolean) {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      // Nonessential persistence.
    }
  }
  function toggleAutoplay(value: boolean) {
    autoplayEnabled.current = value;
    setAutoplay(value);
    preference("parlons-autoplay", value);
    if (!value) stop();
  }
  function toggleSlow(value: boolean) {
    setSlow(value);
    preference("parlons-slow", value);
  }

  async function playCurrent(current: number) {
    if (!player.current) return;
    setWorking(true);
    try {
      await player.current?.play();
      if (generation.current === current) {
        setBlocked(false);
        setNotice("");
      }
    } catch (error) {
      if (generation.current !== current) return;
      if (
        typeof error === "object" &&
        error !== null &&
        "name" in error &&
        error.name === "NotAllowedError"
      ) {
        completion.current?.(false);
        completion.current = null;
        setWorking(false);
        setBlocked(true);
        setNotice(
          "浏览器阻止了自动播放，请点击播放。 / Click Play response to listen.",
        );
      } else {
        stop();
        setNotice(
          "无法播放语音，你仍可阅读回复。 / Audio unavailable; text is still available.",
        );
      }
    }
  }

  async function speak(
    text: string,
    wait = false,
    playbackRate?: 0.8 | 1,
    playbackVoice = voice,
  ): Promise<boolean> {
    stop();
    explicitRate.current = playbackRate ?? null;
    setNotice("");
    setWorking(true);
    const current = generation.current;
    const abort = new AbortController();
    controller.current = abort;
    try {
      const started = performance.now();
      const source = client === api && canStreamMp3()
        ? await prepareAudioSource(await synthesizeStream(text, abort.signal, playbackVoice), abort.signal)
        : { url: URL.createObjectURL(
            playbackVoice === "default"
              ? await client.synthesize(text, abort.signal)
              : await client.synthesize(text, abort.signal, playbackVoice)
          ), ready: Promise.resolve(), done: Promise.resolve() };
      const url = source.url;
      // Observe stream errors immediately, including while waiting for sourceopen.
      const failed = source.done.catch(() => {
        if (generation.current === current && !abort.signal.aborted) {
          stop();
          setNotice("语音加载失败，可继续文字对话。 / Audio failed; text chat is available.");
        }
      });
      void failed;
      if (current !== generation.current) {
        URL.revokeObjectURL(url);
        return false;
      }
      objectUrl.current = url;
      const audio = reusable.current || new Audio(url);
      audio.src = url;
      audio.volume = 1;
      player.current = audio;
      audio.playbackRate = explicitRate.current ?? rate.current;
      const ended = new Promise<boolean>((resolve) => {
        completion.current = resolve;
      });
      audio.onended = () => {
        if (generation.current === current) {
          completion.current?.(true);
          completion.current = null;
          stop();
        }
      };
      audio.onerror = () => {
        if (generation.current !== current) return;
        stop();
        setNotice(
          "语音加载失败，可继续文字对话。 / Audio failed; text chat is available.",
        );
      };
      await source.ready;
      if (current !== generation.current) return false;
      await playCurrent(current);
      if (current === generation.current) console.debug("[Parlons latency] tts_to_play_ms", Math.round(performance.now() - started));
      if (wait) return await ended;
      return current === generation.current;
    } catch (error) {
      if (current !== generation.current) return false;
      stop();
      // Keep only the backend's fixed diagnostic label, never raw upstream content.
      const diagnostic =
        error instanceof Error
          ? error.message.match(
              /^ElevenLabs \[(?:authentication|permission|billing|quota_or_rate_limit|connection|timeout|request_rejected|upstream|invalid_response|internal)(?: HTTP \d{3})?\]/,
            )?.[0]
          : undefined;
      setNotice(
        diagnostic
          ? `${diagnostic}：朗读失败，可继续文字对话。 / ${diagnostic}: Speech playback failed; text chat is available.`
          : "语音服务暂不可用，可继续文字对话。 / Speech unavailable; text chat is available.",
      );
    }
    return false;
  }

  function unlock() {
    if (reusable.current) return;
    const bytes = Uint8Array.from(
      atob("UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA=="),
      (char) => char.charCodeAt(0),
    );
    const silentUrl = URL.createObjectURL(
      new Blob([bytes], { type: "audio/wav" }),
    );
    const audio = new Audio(silentUrl);
    reusable.current = audio;
    audio.volume = 0;
    void audio
      .play()
      .then(() => {
        if (audio.volume === 0) {
          audio.pause();
          audio.volume = 1;
        }
      })
      .catch(() => {
        audio.volume = 1;
      })
      .finally(() => URL.revokeObjectURL(silentUrl));
  }

  async function playResponse(text: string, ready: boolean, playbackVoice = voice) {
    if (autoplayEnabled.current && ready) await speak(text, false, undefined, playbackVoice);
  }
  return {
    autoplay,
    working,
    speaking: working,
    unlock,
    speakAndWait: (text: string) => speak(text, true),
    slow,
    notice,
    blocked,
    stop,
    speak,
    speakAtRate: (text: string, playbackRate: 0.8 | 1, playbackVoice = voice) =>
      speak(text, false, playbackRate, playbackVoice),
    playResponse,
    toggleAutoplay,
    toggleSlow,
    retry: () => playCurrent(generation.current),
  };
}
