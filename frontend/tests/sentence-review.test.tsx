import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { Studio } from "../components/Studio";
import { demoApi } from "../lib/demo";

beforeEach(() => {
  vi.restoreAllMocks();
  vi.stubGlobal("Audio", class {
    play = vi.fn().mockResolvedValue(undefined);
    pause = vi.fn();
    removeAttribute = vi.fn();
    playbackRate = 1;
  });
  localStorage.clear();
  localStorage.setItem("parlons-demo-learning", JSON.stringify({ levelChosen: true, book: { version: 2, seen: [], cards: [{
    id: "s:2", kind: "correction", original: "x", sent: "Je n'ai pas reçu le argent.",
    corrected: "Je n'ai pas reçu l'argent.", wrong: "le argent", focus: "l'argent", category: "article",
    explanation: "元音前省音", prompt: "", topic: "caf", scene: "", occurrences: 1, accepted: false,
    reviews: 0, due: 0, created: 0,
  }] }, outing: { topic: "dinner_guest", title: "", situation: "", at: Date.now() } }));
});
const click = async (name: string | RegExp) => userEvent.click(await screen.findByRole("button", { name }));

it("reviews from the home page, then brings the sentence back into a conversation", async () => {
  const session = vi.spyOn(demoApi, "session");
  render(<Studio demo />);
  await click(/复习 1 句/);
  await screen.findByRole("heading", { name: /中文意思/ });
  await click("说好了，看答案");
  expect(screen.getByText("l'argent").tagName).toBe("MARK");
  await click("说对了");
  await click(/用这几句聊一聊/);
  await waitFor(() => expect(session.mock.lastCall?.[2]?.review_targets).toEqual(["Je n'ai pas reçu l'argent."]));
  expect(session.mock.lastCall?.[1]).toBe("caf");
});

it("still reviews when no cue can be generated", async () => {
  vi.spyOn(demoApi, "cards").mockRejectedValue(new Error("offline"));
  render(<Studio demo />);
  await click(/复习 1 句/);
  expect(await screen.findByRole("heading", { name: "Je n'ai pas reçu le argent." })).toBeVisible();
  await click("说好了，看答案");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Je n'ai pas reçu l'argent.");
});

it("starts the conversation straight from the errand card", async () => {
  const session = vi.spyOn(demoApi, "session");
  render(<Studio demo />);
  await click(/再练一次/);
  await waitFor(() => expect(session.mock.lastCall?.[1]).toBe("dinner_guest"));
});
