import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MessageList } from "../components/MessageList";
import type { Message } from "../lib/types";

const messages: Message[] = [
  { id: 1, role: "user", content: "Je voudrais une café." },
  {
    id: 2,
    role: "assistant",
    content: "Et avec ça ?",
    correction: "café 是阳性名词。",
    corrected_text: "Je voudrais un café.",
  },
];
const defaults = {
  messages,
  busy: false,
  speechReady: true,
  language: "zh" as const,
  onSpeak: () => {},
  onTranslate: async () => "还需要什么？",
};

describe("inline learning", () => {
  it("starts collapsed and attaches the learning card below the learner, not the assistant", () => {
    const save = vi.fn();
    const { container } = render(<MessageList {...defaults} onSaveCorrection={save} />);
    expect(screen.queryByRole("complementary")).toBeNull();
    const preview = screen.getByRole("button", { name: /查看解释和其他表达/ });
    expect(preview).toHaveTextContent("Je voudrais un café.");
    expect(preview.querySelector("mark")).toHaveTextContent("un");
    expect(screen.queryByText(/一个小建议/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
    expect(
      container.querySelector(".message.user .correction-card"),
    ).toBeTruthy();
    expect(
      container.querySelector(".message.assistant .correction-card"),
    ).toBeNull();
    expect(screen.getByText("café 是阳性名词。")).toBeVisible();
    const card = screen.getByRole("complementary", { name: "本轮纠错" });
    expect(card).not.toHaveTextContent("Je voudrais un café.");
    expect(card).not.toHaveTextContent("你说的");
    expect(card).not.toHaveTextContent("改写你的完整发言，保留原意。");
    expect(preview).toHaveTextContent("Je voudrais un café.");
    expect(screen.getByText("Je voudrais une café.")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "收进笔记本" }));
    expect(save).toHaveBeenCalledWith(2);
    expect(screen.getAllByRole("button", { name: "朗读这条表达" })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: "复制这条表达" })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "收起学习卡" }));
    expect(screen.queryByRole("complementary")).toBeNull();
  });
  it("opens only one card and does not invent praise for an empty correction", () => {
    render(
      <MessageList
        {...defaults}
        messages={[
          ...messages,
          { id: 3, role: "user", content: "Merci." },
          { id: 4, role: "assistant", content: "Avec plaisir !" },
        ]}
      />,
    );
    expect(screen.queryByText(/表达很好/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
    fireEvent.click(screen.getByRole("button", { name: /表达选项/ }));
    expect(screen.getAllByRole("complementary")).toHaveLength(1);
    expect(screen.queryByText("café 是阳性名词。")).toBeNull();
    expect(screen.getByText(/本轮没有提供纠错反馈/)).toBeVisible();
  });
  it("suppresses all per-turn learning in continuous conversation", () => {
    render(<MessageList {...defaults} hideCorrections />);
    expect(
      screen.queryByRole("button", { name: /查看解释和其他表达/ }),
    ).toBeNull();
  });
  it("generates separate alternatives only on demand and caches them across closing", async () => {
    const rewrite = vi.fn(async (_text: string, style: "polite" | "slang" | "natural") => ({
      expression:
        style === "polite"
          ? "Je souhaiterais un café, s’il vous plaît."
          : "Un café, s’il te plaît.",
      explanation:
        style === "polite" ? "使用条件式表达礼貌请求。" : "简短的日常表达。",
    }));
    render(<MessageList {...defaults} onRewrite={rewrite} />);
    expect(rewrite).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(screen.getByText("café 是阳性名词。")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "更礼貌" }));
    await screen.findByText("Je souhaiterais un café, s’il vous plaît.");
    fireEvent.click(screen.getByRole("button", { name: "俚语" }));
    await screen.findByText("Un café, s’il te plaît.");
    fireEvent.click(screen.getByRole("button", { name: "收起学习卡" }));
    fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
    fireEvent.click(screen.getByRole("button", { name: "更礼貌" }));
    await screen.findByText("Je souhaiterais un café, s’il vous plaît.");
    expect(rewrite).toHaveBeenCalledTimes(2);
  });
  it("uses the new interface language and ignores late results from another exploration choice", async () => {
    let resolvePolite!: (value: {
      expression: string;
      explanation: string;
    }) => void;
    const rewrite = vi.fn(
      (_text: string, style: "polite" | "slang" | "natural", language: "en" | "zh") =>
        style === "polite" && language === "zh"
          ? new Promise<{ expression: string; explanation: string }>(
              (resolve) => {
                resolvePolite = resolve;
              },
            )
          : Promise.resolve({
              expression: "Un café, s’il te plaît.",
              explanation:
                language === "en" ? "A casual request." : "日常请求。",
            }),
    );
    const { rerender } = render(
      <MessageList {...defaults} onRewrite={rewrite} />,
    );
    fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
    fireEvent.click(screen.getByRole("button", { name: "更礼貌" }));
    fireEvent.click(screen.getByRole("button", { name: "俚语" }));
    await screen.findByText("日常请求。");
    resolvePolite({ expression: "Bonjour", explanation: "旧结果" });
    await waitFor(() => expect(screen.queryByText("旧结果")).toBeNull());
    rerender(<MessageList {...defaults} language="en" onRewrite={rewrite} />);
    fireEvent.click(screen.getByRole("button", { name: "Slang" }));
    await screen.findByText("A casual request.");
    expect(rewrite).toHaveBeenLastCalledWith(
      "Je voudrais une café.",
      "slang",
      "en",
    );
  });
  it("retries failed rewrites without leaving a stuck loading state", async () => {
    const rewrite = vi
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue({
        expression: "Un café, s’il vous plaît.",
        explanation: "A polite request.",
      });
    render(<MessageList {...defaults} onRewrite={rewrite} />);
    fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
    fireEvent.click(screen.getByRole("button", { name: "更礼貌" }));
    fireEvent.click(await screen.findByRole("button", { name: /生成失败/ }));
    await screen.findByText("Un café, s’il vous plaît.");
    expect(rewrite).toHaveBeenCalledTimes(2);
  });
  it("preserves on-demand translations", async () => {
    const translate = vi.fn(async () => "还需要什么？");
    render(<MessageList {...defaults} onTranslate={translate} />);
    expect(translate).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "翻译" }));
    await screen.findByText("还需要什么？");
    fireEvent.click(screen.getByRole("button", { name: "收起翻译" }));
    expect(screen.queryByText("还需要什么？")).toBeNull();
  });
});

it("translates an existing explanation on opening after the interface language changes", async () => {
  const translate = vi.fn(async () => "Café is a masculine noun.");
  render(<MessageList {...defaults} language="en" onTranslate={translate} />);
  expect(translate).not.toHaveBeenCalled();
  fireEvent.click(
    screen.getByRole("button", { name: /View explanation and alternatives/ }),
  );
  await screen.findByText("Café is a masculine noun.");
  expect(translate).toHaveBeenCalledExactlyOnceWith("café 是阳性名词。", "en");
  const polite = screen.getByRole("button", { name: "More polite" });
  fireEvent.click(polite);
  expect(polite).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText("Café is a masculine noun.")).toBeVisible();
  fireEvent.click(polite);
  expect(polite).toHaveAttribute("aria-expanded", "false");
  expect(
    screen.queryByRole("region", { name: "Polite alternative" }),
  ).toBeNull();
});

it("offers slang distinctly from correction and politeness, using the whole original message", async () => {
  const rewrite = vi.fn(async () => ({
    expression: "Je voudrais un café.",
    explanation: "No suitable slang substitution here.",
  }));
  render(
    <MessageList
      {...defaults}
      language="en"
      onRewrite={rewrite}
      onTranslate={async () => "Café is masculine."}
    />,
  );
  fireEvent.click(
    screen.getByRole("button", { name: /View explanation and alternatives/ }),
  );
  expect(screen.queryByRole("tab", { name: "More natural" })).toBeNull();
  expect(rewrite).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Slang" }));
  await screen.findByText("No suitable slang substitution here.");
  expect(rewrite).toHaveBeenCalledExactlyOnceWith(
    "Je voudrais une café.",
    "slang",
    "en",
  );
});

it("rewrites the entire user utterance for both styles even when correction contains only a fragment", async () => {
  const original =
    "Je voudrais une café. Ensuite, je vais retrouver mes amis au cinéma.";
  const rewrite = vi.fn(async () => ({
    expression:
      "Je souhaiterais un café. Ensuite, je vais retrouver mes amis au cinéma.",
    explanation: "完整改写。",
  }));
  render(
    <MessageList
      {...defaults}
      messages={[
        { id: 1, role: "user", content: original },
        {
          id: 2,
          role: "assistant",
          content: "D’accord.",
          correction: "café 是阳性。",
          corrected_text: "un café",
        },
      ]}
      onRewrite={rewrite}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: /查看解释和其他表达/ }));
  fireEvent.click(screen.getByRole("button", { name: "更礼貌" }));
  await screen.findByText("完整改写。");
  expect(rewrite).toHaveBeenLastCalledWith(original, "polite", "zh");
  fireEvent.click(screen.getByRole("button", { name: "俚语" }));
  await waitFor(() =>
    expect(rewrite).toHaveBeenLastCalledWith(original, "slang", "zh"),
  );
  expect(screen.queryByText(/俚语 \/ verlan/)).toBeNull();
});

it("places slow playback after Listen and sends per-message rates, respecting speech availability", () => {
  const speak = vi.fn();
  const { container, rerender } = render(
    <MessageList {...defaults} language="en" onSpeak={speak} />,
  );
  const actions = container.querySelector(".reply-actions");
  expect(
    [...actions!.querySelectorAll("button")].map((button) =>
      button.textContent?.trim(),
    ),
  ).toEqual(["Listen", "0.8×", "Translate", "Copy"]);
  fireEvent.click(screen.getByRole("button", { name: "Slow listen (0.8×)" }));
  expect(speak).toHaveBeenLastCalledWith("Et avec ça ?", 0.8);
  fireEvent.click(screen.getByRole("button", { name: "Listen" }));
  expect(speak).toHaveBeenLastCalledWith("Et avec ça ?", 1);
  rerender(
    <MessageList
      {...defaults}
      language="en"
      speechReady={false}
      onSpeak={speak}
    />,
  );
  expect(
    screen.getByRole("button", { name: "Slow listen (0.8×)" }),
  ).toBeDisabled();
});

it("never presents an unchecked sentence as error-free", () => {
  const unchecked = [messages[0], { ...messages[1], correction: "", corrected_text: "" }];
  const { rerender } = render(<MessageList {...defaults} messages={unchecked} uncheckedIds={[1]} />);
  fireEvent.click(screen.getByText("这句的纠错没生成 · 查看"));
  expect(screen.getByText(/不代表没有错误/)).toBeVisible();
  rerender(<MessageList {...defaults} messages={unchecked} />);
  expect(screen.getByText("表达选项 · 查看")).toBeVisible();
});
