import { assistantOpening } from "../lib/persona";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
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
  cleanup: vi.fn(),
}));
vi.mock("../lib/silence", async (original) => ({
  ...(await original<typeof import("../lib/silence")>()),
  prepareSilence: vi.fn(),
  releaseSilence: vi.fn(),
  watchSilence: vi.fn((_stream, end, empty) => {
    detector.end = end;
    detector.empty = empty;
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
  vi.spyOn(api, "session").mockImplementation(async (id, topic) => {
    selectedTopic = topic;
    messages = [
      {
        id: 1,
        role: "assistant",
        content: assistantOpening(
          catalog.find((item) => item.id === topic)!.opening,
        ),
      },
    ];
    return { id, topic, messages };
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
  await user.click(screen.getByRole("button", { name: "自由聊天" }));
  await screen.findByText(assistantOpening(catalog[0].opening));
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
it("opens category, then the one-minute preparation, then the chat", async () => {
  const user = userEvent.setup();
  render(<Home />);
  await user.click(screen.getByRole("button", { name: "办事" }));
  expect(api.session).not.toHaveBeenCalled();
  await user.click(
    screen.getByRole("button", { name: /办理银行卡.*看准备/ }),
  );
  await user.click(screen.getByRole("button", { name: "开始演练" }));
  await screen.findByRole("heading", { name: "办理银行卡" });
  expect(api.session).toHaveBeenCalledWith(
    expect.any(String),
    "bank_card",
    expect.objectContaining({ scene: "办理银行卡" }),
  );
  expect(screen.queryByText("找点灵感")).not.toBeInTheDocument();
  expect(screen.queryByText("练习工具")).not.toBeInTheDocument();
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
  await user.click(screen.getByRole("button", { name: "自由聊天" }));
  await screen.findByText(assistantOpening(catalog[0].opening));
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
      { language: "en", practice_mode: "guided" },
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
      { language: "zh", practice_mode: "guided" },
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
  await user.click(screen.getByRole("button", { name: "自由聊天" }));
  await screen.findByText(assistantOpening(catalog[0].opening));
  expect(api.synthesize).not.toHaveBeenCalled();
});
it("hands-free mode sends after silence, waits for playback end, then listens again", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
  await user.click(screen.getByRole("button", { name: "结束后总结" }));
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  act(() => detector.end?.());
  await waitFor(() =>
    expect(api.chat).toHaveBeenCalledWith(
      expect.any(String),
      "Bonjour, je voudrais un café.",
      "t1",
      { language: "zh", practice_mode: "conversation" },
    ),
  );
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  expect(Recorder.current.state).toBe("inactive");
  expect(trackStop).toHaveBeenCalled();
  expect(screen.queryByText("Example correction")).not.toBeInTheDocument();
  act(() => MockAudio.current.onended?.());
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
  await user.click(screen.getByRole("button", { name: "连续对话" }));
  await user.click(screen.getByRole("button", { name: "开启连续对话" }));
  await waitFor(() => expect(Recorder.current.state).toBe("recording"));
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  expect(await screen.findByText("Polite greeting")).toBeInTheDocument();
  expect(screen.getByText("Masculine noun")).toBeInTheDocument();
  expect(api.review).toHaveBeenCalledWith(
    expect.any(String),
    "zh",
    expect.any(AbortSignal),
  );
});

it("hiding the page stops capture without submitting the unfinished turn", async () => {
  const user = await enter();
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  await user.click(screen.getByRole("button", { name: "练习模式设置" }));
  await user.click(screen.getByText("高级设置", {exact:true}));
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
  expect(screen.getByLabelText("Camille 与聊天设置")).toBeInTheDocument();
  expect(
    screen.getAllByRole("img", { name: /Camille/ }).length,
  ).toBeGreaterThan(0);
  expect(api.synthesize).toHaveBeenCalledWith(
    expect.stringContaining("Comment s’est passée ta journée"),
    expect.any(AbortSignal),
  );
});


it("edits a hint without sending and sends a fresh suggestion directly once", async () => {
  const suggestion = "Je voudrais un aller-retour, s’il vous plaît.";
  vi.spyOn(api, "assist").mockResolvedValue({
    expression: suggestion,
    explanation: "This explanation should not be displayed.",
  });
  const user = await enter();
  await user.click(screen.getByRole("button", { name: /给我提示/ }));
  await user.click(screen.getByRole("button", { name: "完整回答" }));
  await screen.findByText(suggestion);
  expect(screen.queryByText("建议回答（尚未发送）")).toBeNull();
  expect(screen.queryByText("This explanation should not be displayed.")).toBeNull();
  await user.click(screen.getByRole("button", { name: "编辑" }));
  expect(screen.getByRole("textbox", { name: "输入内容" })).toHaveValue(suggestion);
  expect(api.chat).not.toHaveBeenCalled();
  await user.clear(screen.getByRole("textbox", { name: "输入内容" }));
  await user.click(screen.getByRole("button", { name: /给我提示/ }));
  await user.click(screen.getByRole("button", { name: "完整回答" }));
  await screen.findByText(suggestion);
  await user.click(screen.getByRole("button", { name: "发送" }));
  await screen.findByText("Avec plaisir ! Et ensuite ?");
  expect(api.chat).toHaveBeenCalledExactlyOnceWith(
    expect.any(String), suggestion, undefined,
    { language: "zh", practice_mode: "guided" },
  );
  expect(screen.getByRole("textbox", { name: "输入内容" })).toHaveValue("");
});

it("retains a directly sent suggestion as an editable draft if the API fails", async () => {
  vi.spyOn(api, "assist").mockResolvedValue({ expression: "Un café, merci.", explanation: "" });
  vi.mocked(api.chat).mockRejectedValueOnce(new Error("offline"));
  const user = await enter();
  await user.click(screen.getByRole("button", { name: /给我提示/ }));
  await user.click(screen.getByRole("button", { name: "完整回答" }));
  await screen.findByText("Un café, merci.");
  await user.click(screen.getByRole("button", { name: "发送" }));
  await waitFor(() => expect(screen.getByRole("textbox", { name: "输入内容" })).toHaveValue("Un café, merci."));
  expect(api.chat).toHaveBeenCalledOnce();
});


it("uses the committed chat snapshot without a follow-up history request", async () => {
  const user = await enter();
  vi.mocked(api.chat).mockImplementationOnce(async (id, text) => ({
    reply: "Réponse rapide.", correction: "", mode: "ai",
    session: { id, topic: selectedTopic, messages: [
      { id: 1, role: "assistant", content: "Bonjour !" },
      { id: 2, role: "user", content: text },
      { id: 3, role: "assistant", content: "Réponse rapide." },
    ] },
  }));
  vi.mocked(api.history).mockClear();
  await user.type(screen.getByRole("textbox", { name: /^(Message|输入内容)$/ }), "Bonjour");
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  await screen.findByText("Réponse rapide.");
  expect(api.history).not.toHaveBeenCalled();
});

it("moves the submitted draft into the chat immediately while the reply is pending", async () => {
  const user = await enter();
  let resolve!: (value: Awaited<ReturnType<typeof api.chat>>) => void;
  vi.mocked(api.chat).mockImplementationOnce(() => new Promise(done => { resolve = done; }));
  const field = screen.getByRole("textbox", { name: /^(Message|输入内容)$/ });
  await user.type(field, "Un chocolat chaud, merci.");
  await user.click(screen.getByRole("button", { name: /^(Send|发送)$/ }));
  expect(field).toHaveValue("");
  expect(screen.getByText("Un chocolat chaud, merci.")).toBeInTheDocument();
  expect(screen.queryByText("Voilà !")).not.toBeInTheDocument();
  const id = vi.mocked(api.chat).mock.calls.at(-1)![0];
  await act(async () => resolve({
    reply: "Voilà !", correction: "", mode: "mock",
    session: { id, topic: selectedTopic, messages: [
      { id: 1, role: "assistant", content: assistantOpening(catalog[0].opening) },
      { id: 2, role: "user", content: "Un chocolat chaud, merci." },
      { id: 3, role: "assistant", content: "Voilà !" },
    ] },
  }));
  expect(await screen.findByText("Voilà !")).toBeInTheDocument();
  expect(screen.getAllByText("Un chocolat chaud, merci.")).toHaveLength(1);
});
