import { act, render, renderHook, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { PrepPage } from "../components/PrepPage";
import { ReviewPanel } from "../components/ReviewPanel";
import { useLearning } from "../hooks/useLearning";
import { useSpeech } from "../hooks/useSpeech";
import { api } from "../lib/api";
import { phrasesAtHand, phrasesFor, sceneSheet } from "../lib/prep";

beforeEach(() => localStorage.clear());
const sheet = sceneSheet("caf", "CAF", "zh");

it("starts beginners on three short sentences and fluent learners on idiomatic ones", () => {
  const beginner = phrasesFor(sheet, "A1-A2");
  expect(beginner.first).toHaveLength(3);
  expect(beginner.first[0]).toBe(sheet.phrases[0]);
  expect(new Set([...beginner.first, ...beginner.more])).toEqual(new Set(sheet.phrases));
  expect(phrasesFor(sheet, "B1-B2")).toEqual({ first: sheet.phrases, more: sheet.natural });
  expect(phrasesFor(sheet, "C1")).toEqual({ first: sheet.natural, more: sheet.phrases });
  expect(phrasesAtHand(sheet, "C1")).toHaveLength(sheet.phrases.length + 2);
  expect(phrasesFor({ ...sheet, natural: undefined }, "C1").first).toBe(sheet.phrases);
});

it("shows the level on the preparation page", () => {
  const props = {
    language: "zh" as const, sheet, loading: false, error: "", mode: "guided" as const,
    twistDefault: false, speechReady: true, disabled: false, onMode: vi.fn(), onSpeak: vi.fn(),
    onSave: vi.fn(), isSaved: () => false, onStart: vi.fn(), onSheet: vi.fn(), onRetry: vi.fn(),
    onSkip: vi.fn(), onBack: vi.fn(),
  };
  const view = render(<PrepPage {...props} level="A1-A2" />);
  expect(screen.getByRole("heading", { name: "先记住这几句" })).toBeVisible();
  view.rerender(<PrepPage {...props} level="C1" />);
  expect(screen.getByRole("heading", { name: "更地道的说法" })).toBeVisible();
});

it("lets the pause follow the level until the learner chooses one", () => {
  localStorage.setItem("parlons-learning", JSON.stringify({ pauseMs: 2500 }));
  const { result } = renderHook(() => useLearning(false, null));
  expect(result.current.pauseMs).toBe(2500);
  act(() => result.current.chooseLevel("A1-A2"));
  expect(result.current.pauseMs).toBe(4000);
  act(() => result.current.setPauseMs(1400));
  act(() => result.current.chooseLevel("C1"));
  act(() => result.current.chooseLevel("A1-A2"));
  expect(result.current.pauseMs).toBe(1400);
});

it("keeps a pause chosen in an earlier version", () => {
  localStorage.setItem("parlons-learning", JSON.stringify({ pauseMs: 1400 }));
  expect(renderHook(() => useLearning(false, null)).result.current.pauseMs).toBe(1400);
});

it("plays slowly for beginners unless they said otherwise", () => {
  const { result, rerender } = renderHook(({ slow }) => useSpeech(api, "default", slow), {
    initialProps: { slow: true },
  });
  expect(result.current.slow).toBe(true);
  rerender({ slow: false });
  expect(result.current.slow).toBe(false);
  act(() => result.current.toggleSlow(false));
  rerender({ slow: true });
  expect(result.current.slow).toBe(false);
});

it("lists more natural wording apart from mistakes", () => {
  render(
    <ReviewPanel language="zh" loading={false} error="" onClose={vi.fn()} review={{
      summary: "不错", strengths: [], corrections: [],
      upgrades: [{ original: "Je veux un café", suggestion: "Je vais prendre un café", explanation: "更自然" }],
    }} />,
  );
  expect(screen.getByRole("heading", { name: "说得对，还可以更地道" })).toBeVisible();
  expect(screen.getByText("Je vais prendre un café")).toBeVisible();
});
