import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { SceneAids } from "../components/SceneAids";
import { Composer } from "../components/Composer";
import { catalog } from "../lib/catalog";
import { prep, sceneSheet, survival } from "../lib/prep";

it("every scene has complete bilingual preparation", () => {
  expect(Object.keys(prep).sort()).toEqual(catalog.map((s) => s.id).sort());
  const chinese = /[\u4e00-\u9fff]/;
  for (const { id, en } of catalog) {
    const english = JSON.stringify(sceneSheet(id, en, "en"));
    expect(english, id).not.toMatch(chinese);
    const scene = prep[id];
    expect(scene.phrases, id).toHaveLength(5);
    expect(scene.questions, id).toHaveLength(3);
    for (const [fr, zh, meaning] of [
      ...scene.phrases,
      ...scene.questions,
      ...survival,
    ]) {
      expect(fr).not.toMatch(chinese);
      expect(fr.length).toBeLessThanOrEqual(200); // Reusable audio limit.
      expect(zh).toMatch(chinese);
      expect(meaning.trim()).toBeTruthy();
    }
    for (const goal of scene.goals)
      expect(goal[0].length).toBeLessThanOrEqual(200);
    for (const source of scene.sources || [])
      expect(source.url).toMatch(/^https:\/\//);
  }
});

it("never sends a phrase and protects an existing draft", async () => {
  const use = vi.fn();
  const user = userEvent.setup();
  const props = {
    language: "zh" as const,
    sheet: sceneSheet("restaurant", "餐厅", "zh"),
    stuck: false,
    disabled: false,
    speechReady: true,
    onSpeak: vi.fn(),
    onSave: vi.fn(),
    isSaved: () => false,
    onUse: use,
    onHelp: vi.fn(),
    onOpenRescue: vi.fn(),
    describeError: (message: string) => message,
  };
  const view = render(<SceneAids {...props} hasDraft />);
  await user.click(screen.getByRole("button", { name: "常用句" }));
  const first = screen.getAllByRole("button", { name: "用这句" })[0];
  expect(first).toBeDisabled();
  view.rerender(<SceneAids {...props} hasDraft={false} />);
  await user.click(screen.getAllByRole("button", { name: "用这句" })[0]);
  expect(use).toHaveBeenCalledWith(prep.restaurant.phrases[0][0]);
});

it("preserves multiline drafts with Shift+Enter and sends with Enter", () => {
  const send = vi.fn();
  render(
    <Composer
      input="Bonjour"
      transcript={null}
      disabled={false}
      listening={false}
      sttReady={true}
      error=""
      onChange={vi.fn()}
      onRecord={vi.fn()}
      onSend={send}
      onDiscard={vi.fn()}
    />,
  );
  const input = screen.getByRole("textbox", { name: /^(Message|输入内容)$/ });
  expect(input.tagName).toBe("TEXTAREA");
  fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
  expect(send).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(send).toHaveBeenCalledTimes(1);
});
