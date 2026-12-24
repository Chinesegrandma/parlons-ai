import { sceneOpening } from "../lib/persona";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import Home from "../app/page";
import { api } from "../lib/api";
import { catalog } from "../lib/catalog";
import type { Message } from "../lib/types";

const detector = vi.hoisted(() => ({
  end: null as (() => void) | null,
  empty: null as (() => void) | null,
  idle: null as (() => void) | null,
  pauseMs: 0,
  cleanup: vi.fn(),
}));
vi.mock("../lib/silence", () => ({
  prepareSilence: vi.fn(),
  releaseSilence: vi.fn(),
  watchSilence: vi.fn((_stream, end, empty, options) => {
    detector.end = end;
    detector.empty = empty;
    detector.idle = options.onIdle;
    detector.pauseMs = options.pauseMs;
    return detector.cleanup;
  }),
}));
class MockAudio {
  static current: MockAudio;
  src = "";
  volume = 1;
  playbackRate = 1;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  play = vi.fn().mockResolvedValue(undefined);
  pause = vi.fn();
  removeAttribute = vi.fn();
  constructor(src: string) {
    this.src = src;
    MockAudio.current = this;
  }
}
const trackStop = vi.fn();
class Recorder {
  static current: Recorder;
  static isTypeSupported() {
    return true;
  }
  state = "inactive";
  mimeType = "audio/webm";
  ondataavailable: ((event: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor() {
    Recorder.current = this;
  }
  start() {
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    this.ondataavailable?.({
      data: new Blob(["synthetic fixture, not real audio"]),
    });
    this.onstop?.();
  }
}
let messages: Message[];
let selectedTopic: (typeof catalog)[number]["id"];
beforeEach(() => {
  selectedTopic = "daily";
  messages = [];
  detector.end = null;
  detector.empty = null;
  trackStop.mockClear();
  detector.cleanup.mockClear();
  vi.spyOn(api, "health").mockResolvedValue({
    mode: "mock",
    speech_ready: true,
    stt_ready: true,
    mock_ai: true,
  });
  vi.spyOn(api, "session").mockImplementation(async (id, topic, options) => {
    selectedTopic = topic;
    messages = [
      {
        id: 1,
        role: "assistant",
        content: sceneOpening(catalog.find((item) => item.id === topic)!),
      },
    ];
    return { id, topic, messages, options };
  });
  vi.spyOn(api, "chat").mockImplementation(async (_id, text) => {
    messages = [
      ...messages,
      { id: messages.length + 1, role: "user", content: text },
      {
        id: messages.length + 2,
        role: "assistant",
        content: "Avec plaisir ! Et ensuite ?",
        correction: "Example correction",
      },
    ];
    return {
      reply: "Avec plaisir ! Et ensuite ?",
      correction: "Example correction",
      mode: "mock",
    };
  });
  vi.spyOn(api, "history").mockImplementation(async (id) => ({
    id,
    topic: selectedTopic,
    messages,
  }));
  vi.spyOn(api, "synthesize").mockResolvedValue(new Blob(["tone"]));
  vi.spyOn(api, "transcribe").mockResolvedValue({
    id: "t1",
    original_text: "Bonjour, je voudrais un café.",
  });
  vi.spyOn(api, "review").mockResolvedValue({
    summary: "Session review",
    strengths: [{ quote: "Bonjour", reason: "Polite greeting" }],
    corrections: [
      {
        original: "une café",
        suggestion: "un café",
        explanation: "Masculine noun",
      },
    ],
  });
  vi.stubGlobal("Audio", MockAudio);
  vi.stubGlobal("MediaRecorder", Recorder);
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: {
      getUserMedia: vi
        .fn()
        .mockResolvedValue({ getTracks: () => [{ stop: trackStop }] }),
    },
  });
});
async function enter() {
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: "直接开始聊天" }));
  await screen.findByText(sceneOpening(catalog[0]));
  await waitFor(() => expect(api.synthesize).toHaveBeenCalledOnce());
  act(() => MockAudio.current.onended?.());
  return user;
}

it("does not create sessions or make billable calls on the home screen", async () => {
  render(<Home />);
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("模拟体验"),
  );
  expect(api.session).not.toHaveBeenCalled();
  expect(api.synthesize).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "办事" })).toBeInTheDocument();
});
it("opens category, group, then a preparation page before any session exists", async () => {
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: "办事" }));
  await user.click(screen.getByRole("button", { name: /银行.*查看具体事项/ }));
  expect(api.session).not.toHaveBeenCalled();
  await user.click(
    screen.getByRole("button", { name: /办理银行卡.*准备并演练/ }),
  );
  await screen.findByRole("heading", { name: "办理银行卡" });
  expect(screen.getByText("问清每月费用")).toBeInTheDocument();
  expect(
    screen.getByText("Bonjour, je voudrais ouvrir un compte courant."),
  ).toBeInTheDocument();
  expect(screen.getByText("有效护照或居留证")).toBeInTheDocument();
  expect(api.session).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "开始演练" }));
  await screen.findByRole("region", { name: "法语对话" });
  expect(api.session).toHaveBeenCalledWith(
    expect.any(String),
    "bank_card",
    expect.objectContaining({
      scene: "办理银行卡",
      goals: ["说明你想开户", "问清每月费用", "确认卡和 RIB 什么时候能拿到"],
      twist: true,
    }),
  );
  // The role stays visible: this is an adviser, not Camille.
  expect(screen.getAllByText("银行顾问").length).toBeGreaterThan(0);
  expect(screen.queryByText("Camille", { exact: true })).toBeNull();
  await user.click(screen.getByRole("button", { name: /任务 0\/3/ }));
  await user.click(screen.getByRole("button", { name: /问清每月费用/ }));
  expect(screen.getByRole("button", { name: /任务 1\/3/ })).toBeVisible();
});
it("autoplays the opening once, and then autoplays generated replies", async () => {
  const user = await enter();
  await user.type(
    screen.getByRole("textbox", { name: /^(Message|输入内容)$/ }),
    "Bonjour",
  );
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  expect(api.synthesize).toHaveBeenCalledTimes(2);
});
it("preserves text-only practice without speech configuration", async () => {
  vi.mocked(api.health).mockResolvedValue({
    mode: "mock",
    speech_ready: false,
    stt_ready: false,
    mock_ai: true,
  });
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: "直接开始聊天" }));
  await screen.findByText(sceneOpening(catalog[0]));
  expect(
    screen.getByRole("button", { name: /^(Record French|录制法语)$/ }),
  ).toBeDisabled();
  await user.type(
    screen.getByRole("textbox", { name: /^(Message|输入内容)$/ }),
    "Bonjour",
  );
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  expect(api.synthesize).not.toHaveBeenCalled();
});
it("uses the chosen language for the UI and new feedback", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "设置" }));
  await user.selectOptions(
    screen.getByRole("combobox", { name: "语言" }),
    "en",
  );
  expect(screen.getByText("Practice preferences")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Free chat" }),
  ).toBeInTheDocument();
  await user.type(
    screen.getByRole("textbox", { name: /^(Message|输入内容)$/ }),
    "Bonjour",
  );
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  await waitFor(() =>
    expect(api.chat).toHaveBeenCalledWith(
      expect.any(String),
      "Bonjour",
      undefined,
      {
        language: "en",
        practice_mode: "guided",
        level: "B1-B2",
        focus: "natural",
        persona: "patient",
      },
    ),
  );
  expect(localStorage.getItem("parlons-language")).toBe("en");
  expect(document.querySelector(".conversation-page")?.textContent).not.toMatch(
    /[\u4e00-\u9fff]/,
  );
});
it("reviews an editable transcript in guided mode instead of auto-sending", async () => {
  const user = await enter();
  await user.click(
    screen.getByRole("button", { name: /^(Record French|录制法语)$/ }),
  );
  await user.click(
    screen.getByRole("button", { name: /^(Stop recording|停止录音)$/ }),
  );
  const input = await screen.findByRole("textbox", {
    name: /^(Edit transcript|编辑转写)$/,
  });
  expect(api.chat).not.toHaveBeenCalled();
  await user.clear(input);
  await user.type(input, "Je voudrais un thé.");
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  await waitFor(() =>
    expect(api.chat).toHaveBeenCalledWith(
      expect.any(String),
      "Je voudrais un thé.",
      "t1",
      expect.objectContaining({ language: "zh", practice_mode: "guided" }),
    ),
  );
});
it("does not send during IME composition", async () => {
  await enter();
  const input = screen.getByRole("textbox", { name: /^(Message|输入内容)$/ });
  fireEvent.change(input, { target: { value: "Bonjour" } });
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  expect(api.chat).not.toHaveBeenCalled();
});
it("supports opening autoplay opt-out", async () => {
  localStorage.setItem("parlons-autoplay", "false");
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: "直接开始聊天" }));
  await screen.findByText(sceneOpening(catalog[0]));
  expect(api.synthesize).not.toHaveBeenCalled();
});
it("hands-free mode sends after silence, waits for playback end, then listens again", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  act(() => detector.end?.());
  await waitFor(() =>
    expect(api.chat).toHaveBeenCalledWith(
      expect.any(String),
      "Bonjour, je voudrais un café.",
      "t1",
      expect.objectContaining({
        language: "zh",
        practice_mode: "conversation",
      }),
    ),
  );
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  expect(Recorder.current.state).toBe("inactive");
  expect(trackStop).toHaveBeenCalled();
  expect(screen.queryByText("Example correction")).not.toBeInTheDocument();
  act(() => MockAudio.current.onended?.());
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  await user.click(screen.getByRole("button", { name: "逐句练习" }));
  expect(Recorder.current.state).toBe("inactive");
  expect(api.transcribe).toHaveBeenCalledOnce();
});
it("explicit cancellation during a pending reply never restarts the microphone or audio", async () => {
  let resolve: (value: {
    reply: string;
    correction: string;
    mode: string;
  }) => void = () => {};
  vi.mocked(api.chat).mockImplementationOnce(
    () =>
      new Promise((done) => {
        resolve = done;
      }),
  );
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  act(() => detector.end?.());
  await waitFor(() => expect(api.chat).toHaveBeenCalledOnce());
  await user.click(screen.getByRole("button", { name: "暂停" }));
  await user.click(screen.getByRole("button", { name: "取消处理" }));
  await act(async () =>
    resolve({ reply: "Late reply", correction: "", mode: "mock" }),
  );
  expect(api.synthesize).toHaveBeenCalledOnce();
  expect(Recorder.current.state).toBe("inactive");
});
it("mode switching stops capture and does not submit partial audio", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  await user.click(screen.getByRole("button", { name: "逐句练习" }));
  expect(Recorder.current.state).toBe("inactive");
  expect(api.transcribe).not.toHaveBeenCalled();
});
it("ends with strengths and corrections together", async () => {
  const user = await enter();
  await user.type(
    screen.getByRole("textbox", { name: /^(Message|输入内容)$/ }),
    "Bonjour",
  );
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  await user.click(screen.getByRole("button", { name: "结束并总结" }));
  const dialog = await screen.findByRole("dialog", { name: "对话总结" });
  expect(await screen.findByText("Polite greeting")).toBeInTheDocument();
  await user.click(within(dialog).getByRole("button", { name: "收藏" }));
  expect(within(dialog).getByRole("button", { name: "已收藏" })).toBeDisabled();
  const saved = JSON.parse(localStorage.getItem("parlons-learning") || "{}");
  expect(saved.book.cards).toContainEqual(
    expect.objectContaining({ corrected: "un café", accepted: true }),
  );
  expect(screen.getByText("Masculine noun")).toBeInTheDocument();
  expect(api.review).toHaveBeenCalledWith(
    expect.any(String),
    "zh",
    expect.any(AbortSignal),
  );
});

it("hiding the page stops capture without submitting the unfinished turn", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  fireEvent(document, new Event("visibilitychange"));
  expect(Recorder.current.state).toBe("inactive");
  expect(api.transcribe).not.toHaveBeenCalled();
});

it("silence timeout pauses without invoking paid provider operations", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  act(() => detector.empty?.());
  expect(Recorder.current.state).toBe("inactive");
  expect(api.transcribe).not.toHaveBeenCalled();
  expect(api.chat).not.toHaveBeenCalled();
});

it("a failed automated reply stops the loop and retains the transcript draft", async () => {
  vi.mocked(api.chat).mockRejectedValueOnce(new Error("failure"));
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  act(() => detector.end?.());
  const draft = await screen.findByRole("textbox", {
    name: /^(Edit transcript|编辑转写)$/,
  });
  expect(draft).toHaveValue("Bonjour, je voudrais un café.");
  expect(api.chat).toHaveBeenCalledOnce();
  expect(api.synthesize).toHaveBeenCalledOnce();
  expect(Recorder.current.state).toBe("inactive");
});

it("Pause submits the current spoken turn, responds and does not restart listening", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  await user.click(screen.getByRole("button", { name: "暂停" }));
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  await waitFor(() => expect(api.synthesize).toHaveBeenCalledTimes(2));
  expect(api.transcribe).toHaveBeenCalledOnce();
  expect(api.chat).toHaveBeenCalledOnce();
  expect(Recorder.current.state).toBe("inactive");
  act(() => MockAudio.current.onended?.());
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "开启连续对话" })).toBeEnabled(),
  );
  expect(Recorder.current.state).toBe("inactive");
});

it("shows Camille’s female assistant avatar and plays her opening introduction once", async () => {
  await enter();
  expect(screen.getByText("Camille", { exact: true })).toBeInTheDocument();
  expect(
    screen.getAllByRole("img", { name: /Camille/ }).length,
  ).toBeGreaterThan(0);
  expect(api.synthesize).toHaveBeenCalledWith(
    expect.stringContaining("Camille, ton assistante"),
    expect.any(AbortSignal),
  );
});

it("a long silence offers help while still listening, and help pauses the microphone", async () => {
  vi.spyOn(api, "help").mockResolvedValue({
    suggestions: [
      { fr: "Je peux revenir demain ?", meaning: "明天再来行吗？" },
    ],
  });
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  expect(detector.pauseMs).toBe(2500);
  act(() => detector.idle?.());
  expect(await screen.findByText(/慢慢想，我还在听/)).toBeVisible();
  expect(Recorder.current.state).toBe("recording");
  await user.click(screen.getByRole("button", { name: "救我一下" }));
  expect(Recorder.current.state).toBe("inactive");
  expect(api.transcribe).not.toHaveBeenCalled();
  await user.type(
    screen.getByRole("textbox", { name: /我想说/ }),
    "能不能明天再来",
  );
  await user.click(screen.getByRole("button", { name: "告诉我怎么说" }));
  await screen.findByText("Je peux revenir demain ?");
  expect(api.help).toHaveBeenCalledWith(
    expect.any(String),
    "能不能明天再来",
    "B1-B2",
    "zh",
  );
  await user.click(screen.getAllByRole("button", { name: "用这句" })[0]);
  expect(screen.getByRole("textbox", { name: "输入内容" })).toHaveValue(
    "Je peux revenir demain ?",
  );
  expect(api.chat).not.toHaveBeenCalled();
});

it("applies a level changed in the middle of a conversation to the next turn", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "设置" }));
  await user.selectOptions(screen.getByLabelText("练习级别"), "A1-A2");
  await user.type(screen.getByRole("textbox", { name: "输入内容" }), "Salut");
  await user.click(screen.getByRole("button", { name: "发送" }));
  await waitFor(() =>
    expect(api.chat).toHaveBeenCalledWith(
      expect.any(String),
      "Salut",
      undefined,
      expect.objectContaining({ level: "A1-A2" }),
    ),
  );
});

it("asks for the level once and points at a fresh correction beside the composer", async () => {
  const user = userEvent.setup();
  render(<Home />);
  await user.click(await screen.findByRole("button", { name: /A1–A2/ }));
  expect(screen.queryByRole("region", { name: "你的水平" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "直接开始聊天" }));
  await screen.findByText(sceneOpening(catalog[0]));
  expect(api.session).toHaveBeenCalledWith(
    expect.any(String),
    "daily",
    expect.objectContaining({ level: "A1-A2" }),
  );
  await user.type(screen.getByRole("textbox", { name: "输入内容" }), "Salut");
  await user.click(screen.getByRole("button", { name: "发送" }));
  expect(
    await screen.findByRole("button", { name: /可以更自然/ }),
  ).toBeVisible();
});

it("turns a real errand into the next rehearsal", async () => {
  vi.spyOn(api, "debrief").mockResolvedValue({
    explanation: "对方要一份住址证明。",
    phrases: [{ fr: "Lequel, exactement ?", meaning: "具体哪个？" }],
    next_situation: "On vous demande un justificatif.",
  });
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: "听不懂怎么办" }));
  await user.click(screen.getByRole("button", { name: "场景" }));
  expect(screen.queryByRole("button", { name: "回来复盘" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "办事" }));
  await user.click(screen.getByRole("button", { name: /CAF.*准备并演练/ }));
  await user.click(screen.getByRole("button", { name: "出门小抄" }));
  expect(await screen.findByText("没听懂时")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "返回" }));
  await user.click(screen.getByRole("button", { name: "返回首页" }));
  await user.click(screen.getByRole("button", { name: "回来复盘" }));
  await user.type(
    screen.getByRole("textbox", { name: /哪句没听懂/ }),
    "justificatif ?",
  );
  await user.click(screen.getByRole("button", { name: "帮我复盘" }));
  await screen.findByText("对方要一份住址证明。");
  expect(api.debrief).toHaveBeenCalledWith(
    expect.objectContaining({ topic: "caf", notes: "justificatif ?" }),
  );
  await user.click(screen.getByRole("button", { name: /就练这个/ }));
  await waitFor(() =>
    expect(api.session).toHaveBeenCalledWith(
      expect.any(String),
      "caf",
      expect.objectContaining({
        situation: "On vous demande un justificatif.",
        review_targets: ["Lequel, exactement ?"],
      }),
    ),
  );
});

it("a failed custom preparation can be skipped, and a late result never replaces another scene", async () => {
  let finish: (
    value: Awaited<ReturnType<typeof api.prepare>>,
  ) => void = () => {};
  vi.spyOn(api, "prepare")
    .mockRejectedValueOnce(
      new Error("[site_quota]：今天的练习次数用完了，明天再来吧。"),
    )
    .mockImplementationOnce(() => new Promise((done) => (finish = done)));
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByText("没有你的情况？自己描述一个"));
  await user.type(screen.getByLabelText("你要去做什么？"), "去市政厅");
  await user.click(screen.getByRole("button", { name: /帮我准备/ }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    /^今天的练习次数用完了/,
  );
  await user.click(screen.getByRole("button", { name: "重试" }));
  await user.click(screen.getByRole("button", { name: "场景" }));
  await user.click(screen.getByRole("button", { name: "面试" }));
  await act(async () =>
    finish({
      partner: "x",
      partner_label: "迟到的结果",
      opening: "Bonjour",
      goals: ["a", "b", "c"],
      phrases: [],
      questions: [],
    }),
  );
  expect(screen.getByRole("heading", { name: "面试" })).toBeVisible();
  expect(screen.queryByText("迟到的结果")).toBeNull();
});

it("lists past rehearsals, reopens a saved review and deletes after confirmation", async () => {
  vi.spyOn(api, "sessions").mockResolvedValue({
    sessions: [
      {
        id: "old",
        topic: "caf",
        created_at: "2026-12-20T10:00:00Z",
        situation: "",
        turns: 4,
        reviewed: true,
      },
    ],
  });
  vi.spyOn(api, "savedReview").mockResolvedValue({
    summary: "Saved review",
    strengths: [],
    corrections: [],
  });
  vi.spyOn(api, "deleteSession").mockResolvedValue({ deleted: true });
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: /练习记录/ }));
  await user.click(await screen.findByRole("button", { name: "看总结" }));
  expect(await screen.findByText("Saved review")).toBeVisible();
  expect(api.review).not.toHaveBeenCalled();
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(screen.getByRole("button", { name: "删除" }));
  expect(api.deleteSession).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "确定删除？" }));
  expect(await screen.findByText("还没有练习记录。")).toBeVisible();
});
