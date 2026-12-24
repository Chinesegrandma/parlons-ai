import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useConversation } from "../hooks/useConversation";
import { api } from "../lib/api";

afterEach(() => vi.restoreAllMocks());

it("remembers which learner message could not be corrected", async () => {
  const session = { id: "s", topic: "caf" as const, messages: [] };
  vi.spyOn(api, "session").mockResolvedValue(session as never);
  vi.spyOn(api, "chat").mockResolvedValue({
    reply: "Oui ?", correction: "", mode: "ai", feedback_pending_failed: true,
    session: { ...session, messages: [
      { id: 7, role: "user", content: "Je veut" }, { id: 8, role: "assistant", content: "Oui ?" },
    ] },
  } as never);
  const { result } = renderHook(() => useConversation(api));
  await waitFor(() => expect(result.current.session).not.toBeNull());
  await act(async () => void (await result.current.send({ text: "Je veut" })));
  expect(result.current.uncheckedIds).toEqual([7]);
});
