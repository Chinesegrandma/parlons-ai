"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, AudioLines, Mic, Pause, ChevronDown, SlidersHorizontal } from "lucide-react";
import { StudioHeader, PracticeSettings } from "./AppChrome";
import { AssistantAvatar, ASSISTANT_NAME } from "./AssistantAvatar";
import { ChallengePanel } from "./ChallengePanel";
import { challengeFor } from "../lib/challenges";
import { BookOpen } from "lucide-react";
import { BrasserieMenu, MenuInvitation } from "./BrasserieMenu";
import { venueOf, venues } from "../lib/venues";
import { Composer } from "./Composer";
import { PracticeAid } from "./PracticeAid";
import { MessageList } from "./MessageList";
import { PracticeHome } from "./PracticeHome";
import { ReviewPanel } from "./ReviewPanel";
import { CheatSheet } from "./CheatSheet";
import { DebriefPage } from "./DebriefPage";
import { PrepPage } from "./PrepPage";
import { hasPrep, phrasesAtHand, sceneSheet, type Sheet } from "../lib/prep";
import { useLearning } from "../hooks/useLearning";
import { NotebookPanel } from "./NotebookPanel";
import { useConversation } from "../hooks/useConversation";
import { useRecorder } from "../hooks/useRecorder";
import { useSpeech } from "../hooks/useSpeech";
import { GlassNotice } from "./GlassNotice";
import { prepareSilence } from "../lib/silence";
import { useLanguage } from "../lib/language";
import { api } from "../lib/api";
import { demoApi } from "../lib/demo";
import { catalog } from "../lib/catalog";
import { goalsFor, paceFor, sentenceOf, type Memory } from "../lib/learning";
import type {
  Health,
  PracticeMode,
  Review,
  Topic,
  Transcript,
  TurnSettings,
  Voice,
  PracticeOptions,
} from "../lib/types";

type Page = "home" | "prep" | "sheet" | "debrief" | "chat" | "notebook";
/** Rehearsed errands are worth debriefing for a few days, not forever. */
const OUTING_DAYS = 3;
const NOT_ERRANDS: Topic[] = ["daily", "clarify", "emergency_call"];
type Phase = "idle" | "listening" | "thinking" | "speaking" | "paused";
export function Studio({ demo = false, userId }: { demo?: boolean; userId?: string }) {
  const client = demo ? demoApi : api;
  const { language, setLanguage, t } = useLanguage();
  const conversation = useConversation(
    client,
    demo ? "parlons-demo-session" : userId ? `parlons-session:${userId}` : "parlons-session",
    false,
  );
  const learning = useLearning(demo, conversation.session, language, userId);
  const feedback = learning.options.feedback;
  const feedbackMode: PracticeMode =
    feedback === "after_session" ? "conversation" : "guided";
  const [voices, setVoices] = useState<Voice[]>([]);
  const partner = learning.voice === "noe" ? "noe" : "camille";
  const partnerName = partner === "noe" ? "Noé" : ASSISTANT_NAME;
  const speech = useSpeech(
    client,
    partner === "noe" || voices.some((item) => item.id === learning.voice)
      ? learning.voice
      : "default",
    paceFor(learning.options.level).slow,
  );
  const [canResume, setCanResume] = useState(false);
  const [page, setPage] = useState<Page>("home");
  // The scene being prepared: a catalog topic, or a sheet for the learner's own words.
  const [prepTopic, setPrepTopic] = useState<Topic>("daily");
  const [custom, setCustom] = useState<Sheet | null>(null);
  const [wish, setWish] = useState("");
  const [preparing, setPreparing] = useState(false);
  const [prepError, setPrepError] = useState("");
  const [sheetFrom, setSheetFrom] = useState<Page>("home");
  const prepRequest = useRef(0);
  const [stuck, setStuck] = useState(false);
  const [mode, setMode] = useState<PracticeMode>("guided");
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const modeMenuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (page !== "chat") setModeMenuOpen(false);
  }, [page]);
  const [settings, setSettings] = useState(false);
  const [health, setHealth] = useState<Health | null>(null);
  const [offline, setOffline] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [aidBusy, setAidBusy] = useState(false);
  const [pausing, setPausing] = useState(false);
  const pauseAfterTurn = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [openingId, setOpeningId] = useState<string | null>(null);
  const playedOpenings = useRef(new Set<string>());
  const [demoListening, setDemoListening] = useState(false);
  const [review, setReview] = useState<Review | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [surprise,setSurprise] = useState<boolean | undefined>(undefined);
  const [reviewNow, setReviewNow] = useState(false);
  const [reviewCardId,setReviewCardId] = useState<string | null>(null);
  const reviewController = useRef<AbortController | null>(null);
  const running = useRef(false);
  const epoch = useRef(0);
  const pending = useRef<Promise<string | null> | null>(null);
  const recorder = useRecorder(
    receivedTranscript,
    recordingError,
    mode === "conversation",
    !!health?.realtime_stt && !demo,
    { pauseMs: learning.pauseMs, onIdle: () => setStuck(true) },
  );
  const session = conversation.session;
  const title = (topic: Topic) =>
    catalog.find((item) => item.id === topic)?.[language] || topic;
  const curated = (topic: Topic) =>
    hasPrep(topic) && topic !== "daily" ? sceneSheet(topic, title(topic), language) : null;
  const activeSheet = custom || curated(prepTopic);
  const situation = session?.options?.situation;
  const chatSheet = !session
    ? null
    : situation
      ? custom?.situation === situation ? custom : null
      : curated(session.topic);
  const outing =
    learning.outing && Date.now() - learning.outing.at < OUTING_DAYS * 86400000
      ? learning.outing
      : null;
  // Only settings changed since this conversation began; challenges choose their own level.
  const begunWith = useRef(learning.options);
  const latestOptions = useRef(learning.options);
  latestOptions.current = learning.options;
  const changedSettings = (): Partial<TurnSettings> => {
    const now = latestOptions.current, then = begunWith.current;
    return {
      ...(now.level !== then.level && { level: now.level }),
      ...(now.focus !== then.focus && { focus: now.focus }),
      ...(now.persona !== then.persona && { persona: now.persona }),
    };
  };
  useEffect(() => {
    if (!recorder.listening) setStuck(false);
  }, [recorder.listening]);
  useEffect(() => {
    if (page === "prep" || page === "sheet" || page === "debrief") window.scrollTo?.(0, 0);
  }, [page]);
  const [menuSession, setMenuSession] = useState<string | null>(null);
  const venue = session?.options?.situation || session?.options?.review_targets?.length ? undefined : venueOf(session?.topic);
  const [narrowMenu, setNarrowMenu] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(max-width: 899px)");
    const update = () => setNarrowMenu(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);
  const menuOpen = page === "chat" && venue && menuSession === session?.id;
  const scene = catalog.find((item) => item.id === session?.topic);
  const roles: Partial<Record<Topic,[string,string]>> = {bank_card:["银行顾问","Bank adviser"],bank_transfer:["银行顾问","Bank adviser"],doctor:["前台","Receptionist"],symptoms:["问诊角色","Consultation partner"],cafe:["店员","Barista"],restaurant:["服务员","Server"],transport:["售票员","Ticket agent"],shopping:["店员","Shop assistant"],renting:["房产顾问","Agent"],post:["邮局职员","Postal clerk"],customer_service:["客服","Support agent"],teacher:["老师","Teacher"],course:["教务","Academic adviser"],report:["同事","Colleague"],interview:["招聘经理","Interviewer"],friends:["朋友","Friend"],invite:["朋友","Friend"],decline:["朋友","Friend"]};
  const scenePartner = chatSheet?.partner;
  const role = session && !session.options?.situation && roles[session.topic] || (scenePartner ? [scenePartner, scenePartner] : undefined);
  const busy = conversation.busy || recorder.transcribing;
  const capturing = recorder.listening || recorder.transcribing || demoListening;
  const speechReady = health?.speech_ready ?? false;
  const turns =
    session?.messages.filter((message) => message.role === "user").length || 0;

  useEffect(() => {
    try {
      setCanResume(
        Boolean(
          session ||
          localStorage.getItem(
            demo ? "parlons-demo-session" : "parlons-session",
          ),
        ),
      );
    } catch {
      setCanResume(Boolean(session));
    }
  }, [session, demo]);
  useEffect(() => {
    let active = true;
    client
      .voices()
      .then((result) => {
        if (active) setVoices(result.voices);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [client]);
  useEffect(() => {
    let active = true;
    client
      .health()
      .then((value) => {
        if (active) {
          setHealth(value);
          setOffline(false);
        }
      })
      .catch(() => {
        if (active) setOffline(true);
      });
    return () => {
      active = false;
    };
  }, [client]);
  useEffect(() => {
    if (
      !session ||
      session.id !== openingId ||
      !health ||
      playedOpenings.current.has(session.id)
    )
      return;
    playedOpenings.current.add(session.id);
    setOpeningId(null);
    const opening = session.messages.find(
      (message) => message.role === "assistant",
    );
    if (opening) void speech.playResponse(opening.content, speechReady, opening.partner === "noe" ? "noe" : learning.voice === "noe" ? "default" : undefined);
    // Only the chosen session opening is played; render changes never repeat it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, openingId, health, speechReady]);
  useEffect(() => {
    if (
      !voiceActive ||
      phase !== "idle" ||
      !session ||
      busy ||
      speech.working ||
      speech.blocked ||
      recorder.listening
    )
      return;
    setPhase("listening");
    void recorder.toggle(session.id);
    // The phase transition reserves a single recording before state updates arrive.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    voiceActive,
    phase,
    session?.id,
    busy,
    speech.working,
    speech.blocked,
    recorder.listening,
  ]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) pauseVoice();
    };
    const currentEpoch = epoch;
    document.addEventListener("visibilitychange", hide);
    return () => {
      running.current = false;
      currentEpoch.current++;
      reviewController.current?.abort();
      document.removeEventListener("visibilitychange", hide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function localizedError(message: string) {
    if (language === "zh") return message.split(" / ")[0];
    const categories: Record<string, string> = {
      authentication: "API key authentication failed.",
      permission: "Access denied. Check API permissions.",
      billing: "Check the provider billing and credits.",
      quota_or_rate_limit: "Quota or rate limit reached.",
      connection: "Connection failed. Check your computer’s network and proxy.",
      timeout: "The request timed out.",
      invalid_response: "The service returned an unexpected response.",
      request_rejected:
        "Request rejected. Check the voice, model and audio format.",
      upstream:
        "The speech provider returned an error. Please try again later.",
      internal: "Speech playback failed. Check the local configuration.",
    };
    const category = Object.keys(categories).find((key) =>
      message.includes(`[${key}`),
    );
    return category
      ? `${message.match(/^ElevenLabs \[[^\]]+\]/)?.[0] || ""} ${categories[category]}`.trim()
      : message.includes(" / ")
        ? message.split(" / ").at(-1)!
        : /[\u4e00-\u9fff]/.test(message)
          ? "The request failed. Your draft is retained; check the service and retry."
          : message;
  }
  async function selectVoice(value: string) {
    if (busy || value === learning.voice) return;
    pauseVoice();
    const nextPartner = value === "noe" ? "noe" : "camille";
    if (page !== "chat" || !session || nextPartner === partner) {
      learning.setVoice(value);
      return;
    }
    const current = epoch.current;
    if (speechReady && speech.autoplay) speech.unlock();
    const greeting = await conversation.greetPartner(nextPartner);
    if (!greeting) return;
    learning.setVoice(value);
    if (epoch.current === current) await speech.playResponse(greeting, speechReady, value);
  }

  function pauseVoice() {
    pauseAfterTurn.current = false;
    setPausing(false);
    running.current = false;
    epoch.current++;
    setOpeningId(null);
    setVoiceActive(false);
    setPhase("paused");
    recorder.cancel();
    speech.stop();
  }
  function interruptSpeech() {
    if (!running.current || phase !== "speaking" || pausing) return;
    // Invalidate the previous speakAndWait continuation before stopping audio.
    epoch.current++;
    speech.stop();
    setPhase("idle");
  }
  function requestPause() {
    if (pausing) {
      pauseVoice();
      return;
    }
    if (recorder.listening || recorder.transcribing || phase === "thinking") {
      pauseAfterTurn.current = true;
      setPausing(true);
      if (recorder.listening) recorder.finish();
      return;
    }
    pauseVoice();
  }
  function recordingError(message: string) {
    pauseVoice();
    conversation.setError(message);
  }
  async function receivedTranscript(value: Transcript) {
    if (!running.current) {
      conversation.acceptTranscript(value);
      return;
    }
    const current = epoch.current;
    setPhase("thinking");
    conversation.acceptTranscript(value);
    let earlyPlayback: Promise<boolean> | undefined;
    const request = conversation.send({
      ...(partner === "noe" && {partner}),
      text: value.original_text,
      transcriptId: value.id,
      originalTranscript: value.original_text,
      language,
      practice_mode: feedbackMode,
      surprise: surprise,
      settings: changedSettings(),
      streaming: !!health?.stream_chat,
      onEarlyReply: (text) => {
        if (current !== epoch.current || !running.current || earlyPlayback) return;
        setPhase("speaking");
        earlyPlayback = speech.speakAndWait(text);
      },
    });
    pending.current = request;
    const reply = await request;
    if (current !== epoch.current || !running.current) return;
    if (!reply) {
      pauseVoice();
      return;
    }
    setPhase("speaking");
    const played = await (earlyPlayback ?? speech.speakAndWait(reply));
    if (current !== epoch.current || !running.current) return;
    if (!played) {
      running.current = false;
      pauseAfterTurn.current = false;
      setPausing(false);
      recorder.cancel();
      setVoiceActive(false);
      setPhase("paused");
      return;
    }
    if (pauseAfterTurn.current) pauseVoice();
    else setPhase("idle");
  }
  function go(next: Page) {
    pauseVoice();
    cancelReview();
    setPage(next);
  }
  function say(text: string) {
    pauseVoice();
    speech.unlock();
    void speech.speak(text);
  }
  function openScene(topic: Topic) {
    prepRequest.current++;
    setCustom(null);
    setPreparing(false);
    setPrepError("");
    setPrepTopic(topic);
    go("prep");
  }
  async function openCustom(text: string) {
    const current = ++prepRequest.current;
    setWish(text);
    setCustom(null);
    setPrepTopic("daily");
    setPrepError("");
    setPreparing(true);
    go("prep");
    try {
      const result = await client.prepare(text, latestOptions.current.level, language);
      if (current !== prepRequest.current) return;
      setCustom({
        topic: "daily",
        title: text.length > 40 ? `${text.slice(0, 40)}…` : text,
        partner: result.partner_label,
        goals: result.goals,
        phrases: result.phrases,
        questions: result.questions,
        bring: [],
        tip: "",
        sources: [],
        situation: text,
        role: result.partner,
        opening: result.opening,
      });
    } catch (error) {
      if (current === prepRequest.current)
        setPrepError(
          localizedError(error instanceof Error ? error.message : "") ||
            t("准备失败，请重试。", "Preparation failed. Try again."),
        );
    } finally {
      if (current === prepRequest.current) setPreparing(false);
    }
  }
  function openSheet(target: Sheet, from: Page) {
    setCustom(target.situation ? target : null);
    setPrepTopic(target.topic);
    setSheetFrom(from);
    go("sheet");
  }
  function leaveFor(target: Sheet) {
    if (!target.situation && NOT_ERRANDS.includes(target.topic)) return;
    learning.setOuting({
      topic: target.topic,
      title: target.title,
      situation: target.situation || "",
      at: Date.now(),
      ...(target.situation ? { sheet: target } : {}),
    });
  }
  function rehearse(target: Sheet, twist: boolean) {
    leaveFor(target);
    void begin(target.topic, {
      goals: target.goals,
      ...(target.situation
        ? {
            scene: t("自定义情境", "Your scenario"),
            situation: target.situation,
            counterpart: target.role,
            opening: target.opening,
          }
        : { scenario_variant: twist ? "surprise" : "standard" }),
    });
  }
  function cancelReview() {
    reviewController.current?.abort();
    setReviewLoading(false);
    setShowReview(false);
    setReview(null);
    setReviewError("");
  }
  async function begin(topic?: Topic, extra?: Partial<PracticeOptions>, cardId?: string) {
    setMenuSession(null);
    setSurprise(undefined);
    setReviewCardId(cardId || null);
    pauseVoice();
    const current = epoch.current;
    speech.unlock();
    cancelReview();
    setDemoListening(false);
    setPage("chat");
    begunWith.current = latestOptions.current;
    const target = catalog.find((item) => item.id === topic);
    const options: PracticeOptions = {
      ...learning.options,
      scene: target?.[language] || "",
      opening: undefined,
      situation: "",
      goals: goalsFor(topic, language),
      review_targets: [],
      explanation_language: language === "en" ? "English" : "Chinese",
      feedback,
      scenario_variant: "standard",
      ...extra,
      partner,
    };
    const result = await conversation.start(topic, topic ? options : undefined);
    if (current === epoch.current && result?.messages.length === 1)
      setOpeningId(result.id);
  }
  /** Bring recalled sentences back into a real exchange. */
  function talkWith(cards: Memory[]) {
    const [first] = cards;
    if (!first) return;
    void begin(first.topic.startsWith("challenge_") ? "daily" : first.topic, {
      scene: t("用上我的句子", "Use my sentences"),
      situation: "Propose une situation nouvelle qui invite à employer les structures cibles sans donner les réponses.",
      review_targets: cards.slice(0, 3).map(sentenceOf),
    }, cards.length === 1 ? first.id : undefined);
  }
  function switchMode(value: PracticeMode) {
    pauseVoice();
    setDemoListening(false);
    setMode(value);
  }
  async function send(suggestion?: string) {
    if (busy || recorder.listening || demoListening || voiceActive || aidBusy) return;
    cancelReview();
    speech.unlock();
    speech.stop();
    const current = epoch.current;
    let earlyPlayback: Promise<void> | undefined;
    const request = conversation.send({
      ...(partner === "noe" && {partner}),
      text: suggestion ?? conversation.input,
      transcriptId: suggestion === undefined ? conversation.transcript?.id : null,
      language,
      practice_mode: feedbackMode,
      surprise: surprise,
      settings: changedSettings(),
      streaming: !!health?.stream_chat,
      onEarlyReply: (text) => {
        if (current !== epoch.current || earlyPlayback) return;
        earlyPlayback = speech.playResponse(text, speechReady);
      },
    });
    pending.current = request;
    const reply = await request;
    if (reply && current === epoch.current)
      await (earlyPlayback ?? speech.playResponse(reply, speechReady));
    else if (!reply && current === epoch.current && earlyPlayback) speech.stop();
  }
  function record() {
    if (aidBusy) return;
    cancelReview();
    speech.unlock();
    speech.stop();
    if (demo) {
      if (demoListening)
        conversation.acceptTranscript({
          id: "demo-transcript",
          original_text: "Je voudrais un café, s’il vous plaît.",
        });
      setDemoListening(!demoListening);
    } else if (session) void recorder.toggle(session.id);
  }
  function startVoice() {
    if (aidBusy) return;
    if (
      demo ||
      !session ||
      busy ||
      conversation.input.trim() ||
      speech.working ||
      speech.blocked
    )
      return;
    cancelReview();
    try {
      prepareSilence();
    } catch {
      conversation.setError(
        t(
          "当前浏览器不支持自动检测停顿，请使用逐句练习。",
          "Automatic turn detection is unavailable; use guided practice.",
        ),
      );
      return;
    }
    speech.unlock();
    conversation.setError("");
    epoch.current++;
    running.current = true;
    setVoiceActive(true);
    setPhase("idle");
  }
  async function finishReview() {
    const id = session?.id;
    pauseVoice();
    if (!id) return;
    reviewController.current?.abort();
    const abort = new AbortController();
    reviewController.current = abort;
    setShowReview(true);
    setReviewLoading(true);
    setReviewError("");
    setReview(null);
    try {
      await pending.current;
      if (abort.signal.aborted) return;
      const result = await client.review(id, language, abort.signal);
      if (!abort.signal.aborted) {
        setReview(result);
        const source = await client.history(id);
        if (!abort.signal.aborted) learning.saveReviewMistakes(source, result);
      }
    } catch (error) {
      if (!abort.signal.aborted)
        setReviewError(
          localizedError(
            error instanceof Error
              ? error.message
              : t("总结暂不可用。", "Review unavailable."),
          ),
        );
    } finally {
      if (!abort.signal.aborted) setReviewLoading(false);
    }
  }
  const status = pausing
    ? t("正在处理这句话，回复后暂停…", "Finishing this turn, then pausing…")
    : phase === "listening"
      ? recorder.transcribing
        ? t("正在转写这句话…", "Transcribing your turn…")
        : recorder.listening
          ? t(
              "正在听你说… 停顿后自动发送",
              "Listening… pause to send automatically",
            )
          : t(
              "正在请求麦克风，请允许录音…",
              "Waiting for microphone permission…",
            )
      : phase === "thinking"
        ? t("正在准备回复…", "Preparing a reply…")
        : phase === "speaking"
          ? t(
              "正在朗读，听完后会继续录音",
              "Speaking. Listening resumes after the reply.",
            )
          : t("准备好时，开启连续对话。", "Start when you are ready.");
  useEffect(() => {
    if (page !== "chat") return;
    const root = document.documentElement;
    const viewport = window.visualViewport;
    const previousScroll = window.scrollY;
    root.classList.add("parlons-chat-open");
    window.scrollTo?.(0, 0);
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const height = viewport?.height ?? window.innerHeight;
        const top = viewport?.offsetTop ?? 0;
        root.style.setProperty("--chat-viewport-height", `${Math.round(height)}px`);
        root.style.setProperty("--chat-viewport-top", `${Math.max(0, Math.round(top))}px`);
        const focused = document.activeElement;
        const editing = focused instanceof HTMLTextAreaElement || focused instanceof HTMLInputElement;
        root.classList.toggle("parlons-keyboard-open", Boolean(editing && window.innerHeight - height > 100));
      });
    };
    update();
    viewport?.addEventListener("resize", update);
    viewport?.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    return () => {
      window.cancelAnimationFrame(frame);
      viewport?.removeEventListener("resize", update);
      viewport?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
      root.classList.remove("parlons-chat-open", "parlons-keyboard-open");
      root.style.removeProperty("--chat-viewport-height");
      root.style.removeProperty("--chat-viewport-top");
      window.scrollTo?.(0, previousScroll);
    };
  }, [page]);
  const navigation = (
    <StudioHeader
      language={language}
      status={
        offline
          ? t("连接暂不可用", "Connection unavailable")
          : !health
            ? t("连接中", "Connecting")
            : demo || health.mock_ai
              ? t("模拟体验", "Demo mode")
              : health.mode === "ai"
                ? t("真实练习", "Live practice")
                : t("文字体验", "Text demo")
      }
      offline={offline}
      privateSite={Boolean(health?.private_site)}
      settings={settings}
      onHome={() => {
        pauseVoice();
        cancelReview();
        setPage("home");
      }}
      onNotebook={() => {
        pauseVoice();
        cancelReview();
        setReviewNow(false);
        setPage("notebook");
      }}
      onSettings={() => setSettings(!settings)}
    />
  );
  const menuPanel = menuOpen && <BrasserieMenu venue={venue} language={language} close={()=>setMenuSession(null)} ask={text=>{
        setMenuSession(null);
        conversation.setInput(conversation.input ? conversation.input + " " + text : text);
      }}/>;
  return (
    <div
      className={`parlons-app ${page === "chat" ? (menuOpen ? "sage-conversation with-menu" : "sage-conversation") : ""}`}
    >
      <div className="sage-atmosphere" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {page !== "chat" && navigation}
      {settings && (
        <PracticeSettings
          language={language}
          options={learning.options}
          onOptions={learning.setOptions}
          voices={voices}
          voice={learning.voice}
          onVoice={selectVoice}
          pauseMs={learning.pauseMs}
          onPauseMs={learning.setPauseMs}
          autoplay={speech.autoplay}
          slow={speech.slow}
          onClose={() => setSettings(false)}
          onLanguage={(value) => {
            pauseVoice();
            cancelReview();
            setLanguage(value);
          }}
          onAutoplay={speech.toggleAutoplay}
          onSlow={speech.toggleSlow}
          privateSite={Boolean(health?.private_site)}
        />
      )}
      {(page === "prep" || page === "sheet" || page === "debrief") && (speech.blocked || speech.notice) && (
        <div className="page-audio">
          {speech.blocked && <button className="retry-audio" onClick={() => void speech.retry()}>
            {t("浏览器暂停了声音，点此播放", "Your browser blocked audio. Tap to play.")}
          </button>}
          {speech.notice && <GlassNotice key={speech.notice} language={language}>{localizedError(speech.notice)}</GlassNotice>}
        </div>
      )}
      {page === "notebook" ? (
        <NotebookPanel
          language={language}
          learning={learning}
          onBack={() => setPage("home")}
          speechReady={speechReady}
          onSpeak={(text) => {
            speech.unlock();
            void speech.speak(text);
          }}
          startReview={reviewNow}
          onTalk={talkWith}
          onPrepare={async (cards) => {
            const result = await client.cards(
              cards.map((card) => ({
                sentence: sentenceOf(card).slice(0, 1200),
                focus: (card.focus || "").slice(0, 1200),
                wrong: (card.wrong || "").slice(0, 1200),
                explanation: card.explanation.slice(0, 2000),
              })),
              latestOptions.current.level,
              language,
            );
            learning.describeCards(cards.map((card) => card.id), result.cards);
          }}
        />
      ) : page === "prep" ? (
        <PrepPage
          key={activeSheet?.title || "loading"}
          language={language}
          level={learning.options.level}
          sheet={activeSheet}
          loading={preparing}
          error={prepError}
          mode={mode}
          twistDefault={false}
          speechReady={speechReady}
          disabled={busy}
          onMode={switchMode}
          onSpeak={say}
          onSave={(line) => learning.add(line.fr, line.meaning, activeSheet?.topic)}
          isSaved={learning.hasExpression}
          onStart={(twist) => activeSheet && rehearse(activeSheet, twist)}
          onSheet={() => {
            if (!activeSheet) return;
            leaveFor(activeSheet);
            openSheet(activeSheet, "prep");
          }}
          onRetry={() => void openCustom(wish)}
          onSkip={() => void begin("daily", { scene: t("自定义情境", "Your scenario"), situation: wish })}
          onBack={() => {
            prepRequest.current++;
            go("home");
          }}
        />
      ) : page === "sheet" && activeSheet ? (
        <CheatSheet
          language={language}
          level={learning.options.level}
          sheet={activeSheet}
          mine={activeSheet.situation ? [] : learning.book.cards
            .filter((card) => card.accepted && card.topic === activeSheet.topic && card.corrected &&
              !activeSheet.phrases.some((line) => line.fr === card.corrected))
            .slice(0, 5)
            .map((card) => ({ fr: sentenceOf(card), meaning: card.meaning || card.explanation }))}
          speechReady={speechReady}
          onSpeak={say}
          fetchAudio={(text, signal) => client.synthesize(text, signal, learning.voice)}
          onBack={() => go(sheetFrom)}
          onDebrief={() => {
            leaveFor(activeSheet);
            go("debrief");
          }}
        />
      ) : page === "debrief" && outing ? (
        <DebriefPage
          language={language}
          title={outing.situation ? outing.title : title(outing.topic)}
          speechReady={speechReady}
          onSubmit={(outcome, notes) => client.debrief({
            topic: outing.topic, situation: outing.situation, outcome, notes,
            level: learning.options.level, language,
          })}
          onSpeak={say}
          onSave={(line) => learning.add(line.fr, line.meaning, outing.topic)}
          isSaved={learning.hasExpression}
          onPractice={(result) => {
            learning.setOuting(null);
            void begin(outing.topic, {
              scene: outing.situation ? t("自定义情境", "Your scenario") : title(outing.topic),
              situation: result.next_situation,
              review_targets: result.phrases.slice(0, 3).map((line) => line.fr),
              opening: outing.sheet?.opening || catalog.find((item) => item.id === outing.topic)?.opening,
              ...(outing.sheet?.role ? { counterpart: outing.sheet.role } : {}),
            });
          }}
          onBack={() => go("home")}
          describeError={localizedError}
        />
      ) : page !== "chat" ? (
        <PracticeHome
          onCustom={(text) => void openCustom(text)}
          onScene={openScene}
          askLevel={learning.ready && !learning.levelChosen}
          onLevel={learning.chooseLevel}
          outing={outing ? (outing.situation ? outing.title : title(outing.topic)) : undefined}
          onDebrief={() => go("debrief")}
          onSheet={() => {
            const target = outing && (outing.sheet || curated(outing.topic));
            if (target) openSheet(target, "home");
          }}
          onDismissOuting={() => learning.setOuting(null)}
          book={learning.book}
          onStudy={() => { setReviewNow(false); setPage("notebook"); }}
onReview={() => { setReviewNow(true); setPage("notebook"); }}
          onRehearse={() => {
            const target = outing && (outing.sheet || curated(outing.topic));
            if (target) rehearse(target, false);
          }}
          canResume={canResume}
          language={language}
          disabled={busy}
          onStart={(topic, options) => void begin(topic, options)}
          level={learning.options.level}
          onResume={() => void begin()}
        />
      ) : (
        <main className="conversation-page">
          {health && !speechReady && (
            <GlassNotice language={language}>
              {t(
                "语音暂不可用，仍可使用文字对话。",
                "Speech unavailable. You can still chat by text.",
              )}
            </GlassNotice>
          )}
          <div className="chat-heading">
            <button
              className="back-scenes"
              onClick={() => {
                pauseVoice();
                setPage("home");
              }}
            >
              <ArrowLeft size={20} />
              <span className="sr-only">{t("场景", "Scenes")}</span>
            </button>
            <details className="identity-menu">
              <summary
                aria-label={t(
                  partnerName + " 与聊天设置",
                  partnerName + " and chat settings",
                )}
              >
                <AssistantAvatar partner={partner} size={36} language={language} />
                <div>
                  <strong>{partnerName}</strong>{role && <small className="scene-role"> · {role[language==="en"?1:0]}</small>}
                  {(demo || health?.mock_ai) && (
                    <span className="demo-indicator">{t("演示", "Demo")}</span>
                  )}
                  <h1>
                    {session?.options?.situation
                      ? session.options.review_targets?.length
                        ? t("用上我的句子", "Use my sentences")
                        : session.options.scene || t("自定义情境", "Your scenario")
                      : scene?.[language] || t("自由聊天", "Free chat")}
                  </h1>
                </div>
                <ChevronDown size={13} aria-hidden="true" />
              </summary>
              <div className="chat-navigation">
                <div className="partner-choices" aria-label={t("切换搭档", "Change partner")}>
                  {(["camille", "noe"] as const).map(id => (
                    <div key={id}>
                      <button type="button" disabled={busy} aria-pressed={partner === id}
                        onClick={event => {
                          void selectVoice(id === "noe" ? "noe" : "default");
                          event.currentTarget.closest("details")?.removeAttribute("open");
                        }}>
                        <AssistantAvatar partner={id} language={language} />
                        <span><strong>{id === "noe" ? "Noé" : "Camille"}</strong>
                          <small>{id === "noe" ? t("轻松，带点幽默", "Relaxed and witty") : t("温柔，耐心倾听", "Warm and attentive")}</small>
                        </span>
                      </button>
                      {!demo && speechReady && <button type="button" disabled={busy}
                        aria-label={t("试听 ", "Preview ") + (id === "noe" ? "Noé" : "Camille")}
                        onClick={() => {
                          pauseVoice();
                          speech.unlock();
                          void speech.speakAtRate("Salut ! Tu me racontes ta journée ?", 1, id === "noe" ? "noe" : "default");
                        }}>▷ {t("试听", "Listen")}</button>}
                    </div>
                  ))}
                </div>
                {navigation}
              </div>
            </details>
            <button
              className="end-review"
              disabled={reviewLoading || (!turns && !conversation.busy)}
              onClick={() => void finishReview()}
            >
              {t("结束并总结", "Finish & review")}
            </button>
          </div>
          <div
            className="chat-mode-picker"
            onKeyDown={(event) => {
              if (event.key === "Escape" && modeMenuOpen) {
                setModeMenuOpen(false);
                modeMenuButton.current?.focus();
              }
            }}
          >
            <button
              ref={modeMenuButton}
              type="button"
              className="chat-mode-summary"
              aria-label={t("练习模式设置", "Practice mode settings")}
              aria-expanded={modeMenuOpen}
              aria-controls={modeMenuOpen ? "chat-mode-options" : undefined}
              onClick={() => setModeMenuOpen((open) => !open)}
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>
                {mode==="guided" && feedback==="each_turn" ? t("学习模式","Learning mode") : mode==="conversation" && feedback==="after_session" ? t("沉浸模式","Immersion mode") : t("自定义模式","Custom mode")}
              </span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {session?.event_status === "introduced" && <span className="event-status" role="status">{t("突发状况","Unexpected event")}</span>}
            {session?.event_status === "resolved" && <span className="event-status resolved" role="status">{t("意外已处理","Event handled")}</span>}
            {modeMenuOpen && (
              <div id="chat-mode-options" className="chat-mode-options">
                <button className="mode-preset" disabled={aidBusy} aria-pressed={mode==="guided"&&feedback==="each_turn"} onClick={()=>{switchMode("guided");learning.setOptions(old=>({...old,feedback:"each_turn"}));setModeMenuOpen(false);modeMenuButton.current?.focus();}}><strong>{t("学习模式","Learning mode")}</strong><small>{t("逐句练习 · 即时纠错","Review each turn")}</small></button>
                <button className="mode-preset" disabled={aidBusy} aria-pressed={mode==="conversation"&&feedback==="after_session"} onClick={()=>{switchMode("conversation");learning.setOptions(old=>({...old,feedback:"after_session"}));setModeMenuOpen(false);modeMenuButton.current?.focus();}}><strong>{t("沉浸模式","Immersion mode")}</strong><small>{t("连续对话 · 结束后总结","Hands-free · feedback at the end")}</small></button>
                {session && session.topic !== "daily" && !session.topic.startsWith("challenge_") && !session.options?.review_targets?.length && <label className="chat-surprise-toggle"><span>{t("随机意外","Unexpected events")}</span><input type="checkbox" checked={surprise ?? (session.options?.scenario_variant === "surprise")} disabled={busy || voiceActive || recorder.listening || session.event_status === "introduced" || session.event_status === "resolved"} onChange={e=>setSurprise(e.target.checked)}/></label>}
                <details className="mode-advanced"><summary>{t("高级设置","Advanced settings")}</summary>
                <span className="chat-mode-label">{t("对话方式", "Recording mode")}</span>
                <div className="mode-switch" role="group" aria-label={t("录音方式", "Recording mode")}>
                  <button
                    type="button"
                    aria-pressed={mode === "guided"}
                    onClick={() => {
                      if (mode !== "guided") switchMode("guided");
                      setModeMenuOpen(false);
                      modeMenuButton.current?.focus();
                    }}
                  >
                    {t("逐句练习", "Guided practice")}
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "conversation"}
                    onClick={() => {
                      if (mode !== "conversation") switchMode("conversation");
                      setModeMenuOpen(false);
                      modeMenuButton.current?.focus();
                    }}
                  >
                    {t("连续对话", "Conversation")}
                  </button>
                </div>
                <span className="chat-mode-label">{t("纠错方式", "Feedback mode")}</span>
                <div className="mode-switch" role="group" aria-label={t("纠错方式", "Feedback mode")}>
                  <button
                    type="button"
                    aria-pressed={feedback === "each_turn"}
                    disabled={busy || voiceActive || recorder.listening}
                    onClick={() => {
                      learning.setOptions((old) => ({ ...old, feedback: "each_turn" }));
                      setModeMenuOpen(false);
                      modeMenuButton.current?.focus();
                    }}
                  >
                    {t("即时纠错", "Correct each turn")}
                  </button>
                  <button
                    type="button"
                    aria-pressed={feedback === "after_session"}
                    disabled={busy || voiceActive || recorder.listening}
                    onClick={() => {
                      learning.setOptions((old) => ({ ...old, feedback: "after_session" }));
                      setModeMenuOpen(false);
                      modeMenuButton.current?.focus();
                    }}
                  >
                    {t("结束后总结", "Review at the end")}
                  </button>
                </div>
                </details>
              </div>
            )}
          </div>
          {session && challengeFor(session.topic) && (
            <ChallengePanel
              key={session.id}
              session={session}
              language={language}
              disabled={
                busy ||
                recorder.listening ||
                demoListening ||
                voiceActive ||
                Boolean(conversation.input.trim())
              }
              onNext={() =>
                void begin(session.topic, {
                  level: session.options?.level ?? learning.options.level,
                  challenge: {
                    seed:
                      ((session.options?.challenge?.seed ?? 0) + 1) %
                      challengeFor(session.topic)!.seeds.length,
                    side: session.options?.challenge?.side ?? "for",
                    timer_seconds:
                      session.options?.challenge?.timer_seconds ?? 0,
                  },
                })
              }
            />
          )}
          {mode === "conversation" && (
            <section
              className={`voice-session ${voiceActive ? "active" : ""}`}
              aria-label={t("连续语音对话", "Hands-free conversation")}
            >
              <div className="voice-orb">
                <AudioLines size={28} />
              </div>
              <div>
                <strong role="status">{(recorder.listening || recorder.transcribing) && recorder.liveText ? recorder.liveText : status}</strong>
                <small>
                  {demo
                    ? t(
                        "离线演示不启动麦克风，可在下方打字体验。",
                        "The offline demo does not use the microphone; type below to try it.",
                      )
                    : t(
                        "播放时不会录音。切换模式、离开页面或暂停会关闭麦克风。",
                        "The microphone is off during playback. Pause, switch mode or leave to stop recording.",
                      )}
                </small>
              </div>
              {voiceActive && phase === "listening" && recorder.listening && (
                <button
                  type="button"
                  className="finish-utterance"
                  onClick={() => recorder.finish()}
                  aria-label={t("我说完了", "I'm done speaking")}
                >
                  {t("我说完了", "I'm done speaking")}
                </button>
              )}
              <button
                disabled={
                  demo ||
                  !health?.stt_ready ||
                  !speechReady ||
                  (!voiceActive &&
                    (busy ||
                      !!conversation.input.trim() ||
                      aidBusy ||
                      speech.working ||
                      speech.blocked))
                }
                onClick={() => (voiceActive ? requestPause() : startVoice())}
              >
                {voiceActive ? <Pause size={18} /> : <Mic size={18} />}
                {voiceActive
                  ? pausing
                    ? t("取消处理", "Cancel")
                    : t("暂停", "Pause")
                  : t("开启连续对话", "Start conversation")}
              </button>
              {voiceActive && phase === "speaking" && !pausing && (
                <button type="button" className="retry-audio" onClick={interruptSpeech}>
                  {t("打断并继续说话", "Interrupt and speak")}
                </button>
              )}
            </section>
          )}
          <section
            className={`focused-chat${capturing ? " is-capturing" : ""}`}
            aria-label={t("法语对话", "French conversation")}
          >
            {narrowMenu && menuPanel}
            <MessageList
              openingCard={venue && session ? <MenuInvitation venue={venue} open={()=>setMenuSession(session.id)} /> : undefined}
              key={"history-" + (session?.id ?? "empty")}
              messages={conversation.visibleMessages}
              uncheckedIds={conversation.uncheckedIds}
              busy={conversation.busy && !conversation.streamText}
              busyLabel={t("正在准备回复…", "Preparing a reply…")}
              speechReady={speechReady && !voiceActive}
              language={language}
              registerContext={scene?.category==="challenge" ? "neutral" : scene?.register==="tu" ? "casual" : scene && ["admin","housing","health","study"].includes(scene.category) ? "formal" : "neutral"}
              hideCorrections={feedback === "after_session"}
              onSaveCorrection={learning.saveCorrection}
              savedCorrectionIds={
                session?.messages
                  .filter((message) =>
                    learning.book.cards.some(
                      (card) =>
                        card.accepted &&
                        card.id === `${session.id}:${message.id}`,
                    ),
                  )
                  .map((message) => message.id) || []
              }
              onSpeak={(text, playbackRate, author) => {
                pauseVoice();
                speech.unlock();
                void speech.speakAtRate(text, playbackRate ?? 1, author === "noe" ? "noe" : learning.voice === "noe" ? "default" : undefined);
              }}
              onRewrite={async (text, style, targetLanguage) => {
                return client.rewrite(text, style, targetLanguage);
              }}
              onLookup={(text, context, targetLanguage) =>
                client.lookup(text, context, targetLanguage)
              }
              onTranslate={async (text, targetLanguage) => {
                const result = await client.translate(text, targetLanguage);
                return result.translation;
              }}
            />
            {speech.blocked && (
              <button
                className="retry-audio"
                onClick={() => void speech.retry()}
              >
                {t(
                  "浏览器暂停了声音，点此播放",
                  "Your browser blocked audio. Tap to play.",
                )}
              </button>
            )}
            {speech.notice && (
              <GlassNotice key={speech.notice} language={language}>
                {localizedError(speech.notice)}
              </GlassNotice>
            )}
            {venue && session && !menuOpen && <button className="menu-reopen" onClick={()=>setMenuSession(session.id)}><BookOpen size={15}/> {venues[venue].short}</button>}
            {voiceActive && session && (
              <PracticeAid
                language={language} sessionId={session.id} client={client} disabled demo={demo} sttReady={false}
                onUse={() => {}} onSend={() => {}} onActivity={setAidBusy} onPrepareRecording={() => {}}
                stuck={stuck && recorder.listening}
                onStuckHelp={pauseVoice}
              />
            )}
            {!voiceActive && session && (
              <PracticeAid
                key={session.id}
                goals={session.options?.goals}
                phrases={chatSheet ? phrasesAtHand(chatSheet, learning.options.level) : undefined}
                language={language}
                sessionId={session.id}
                client={client}
                disabled={busy || recorder.listening || demoListening}
                demo={demo}
                sttReady={health?.stt_ready ?? false}
                onActivity={setAidBusy}
                onPrepareRecording={() => speech.stop()}
                speechReady={speechReady}
                onSpeak={(text)=>{speech.unlock();void speech.speak(text);}}
                onUse={(text) => {
                  conversation.discard();
                  conversation.setInput(text);
                  document.querySelector<HTMLTextAreaElement>(".focused-chat .composer textarea")?.focus();
                }}
                onSend={(text) => void send(text)}
              />
            )}
            {!voiceActive && (
              <Composer
                hideMicrophone={mode === "conversation"}
                language={language}
                transcribing={recorder.transcribing}
                input={conversation.input}
                liveText={recorder.liveText}
                transcript={conversation.transcript}
                disabled={busy || aidBusy || !session}
                listening={demo ? demoListening : recorder.listening}
                sttReady={health?.stt_ready ?? false}
                error={localizedError(conversation.error)}
                onChange={conversation.setInput}
                onRecord={record}
                onSend={() => void send()}
                onDiscard={conversation.discard}
                demo={demo}
              />
            )}
            {voiceActive && conversation.error && (
              <p role="alert">{localizedError(conversation.error)}</p>
            )}
          </section>
          {showReview && (
            <ReviewPanel
              review={review}
              language={language}
              loading={reviewLoading}
              error={reviewError}
              turns={turns}
              spokenTurns={session?.messages.filter(m=>m.role==="user" && m.original_transcript!=null).length || 0}
              onHome={()=>{cancelReview();setPage("home");}}
              onSheet={chatSheet ? () => openSheet(chatSheet, "chat") : undefined}
              onRetry={()=>void finishReview()}
              onRecall={reviewCardId && turns>0 ? (remembered)=>{learning.review(reviewCardId,remembered);setReviewCardId(null);} : undefined}
              onPractice={session ? ()=>void begin(session.topic, session.options, reviewCardId || undefined) : undefined}
              onClose={() => {
                reviewController.current?.abort();
                setReviewLoading(false);
                setShowReview(false);
              }}
            />
          )}
        </main>
      )}
      {!narrowMenu && menuPanel}
    </div>
  );
}
