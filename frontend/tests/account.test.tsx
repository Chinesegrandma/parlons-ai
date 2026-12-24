import { renderHook, act, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useLearning } from "../hooks/useLearning";
import { api, ApiError } from "../lib/api";
import { readScoped, scoped } from "../lib/scope";

const id = "0123456789abcdef01234567";
beforeEach(() => {
  document.cookie = `parlons_user=${id}; path=/`;
});
afterEach(() => {
  document.cookie = "parlons_user=; path=/; max-age=0";
  vi.useRealTimers();
});

it("keeps each account's browser data apart and adopts old data only once", () => {
  localStorage.setItem("parlons-learning", "mine");
  expect(scoped("parlons-learning")).toBe(`parlons-learning:${id}`);
  expect(readScoped("parlons-learning")).toBe("mine");
  expect(localStorage.getItem("parlons-learning")).toBeNull();
  document.cookie = "parlons_user=ffffffffffffffffffffffff; path=/";
  expect(readScoped("parlons-learning")).toBeNull();
});

it("merges the server notebook, and merges again when another device saved first", async () => {
  const card = (name: string, created: number) => ({
    id: name,
    kind: "expression" as const,
    original: name,
    sent: name,
    corrected: name,
    explanation: "",
    prompt: "",
    topic: "daily" as const,
    scene: "",
    occurrences: 1,
    accepted: true,
    reviews: 0,
    due: 0,
    created,
  });
  vi.spyOn(api, "notebook")
    .mockResolvedValueOnce({
      version: 1,
      data: { book: { cards: [card("server", 1)], seen: [] } },
    })
    .mockResolvedValueOnce({
      version: 2,
      data: {
        book: { cards: [card("server", 1), card("phone", 2)], seen: [] },
      },
    });
  const save = vi
    .spyOn(api, "saveNotebook")
    .mockRejectedValueOnce(new ApiError("stale", 409))
    .mockResolvedValue({ version: 3 });
  const { result } = renderHook(() => useLearning(false, null));
  await waitFor(() => expect(result.current.book.cards).toHaveLength(1));
  act(() => result.current.add("local"));
  await waitFor(() => expect(save).toHaveBeenCalledTimes(2), { timeout: 6000 });
  const [version, data] = save.mock.calls[1];
  expect(version).toBe(2);
  expect(
    (data as { book: { cards: { corrected: string }[] } }).book.cards
      .map((item) => item.corrected)
      .sort(),
  ).toEqual(["local", "phone", "server"]);
  expect(result.current.syncError).toBe(false);
}, 10000);
