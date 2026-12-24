import { expect, it, vi } from "vitest";
import { chatStream } from "../lib/api";
import { pcmBase64 } from "../lib/realtimeSTT";

it("encodes signed little-endian PCM without exposing the API key", () => {
  const encoded = pcmBase64(new Float32Array([-1, 0, 1]));
  expect([...atob(encoded)].map(c => c.charCodeAt(0))).toEqual([0, 128, 0, 0, 255, 127]);
});

it("delivers streamed reply before the final correction snapshot", async () => {
  const encoder = new TextEncoder();
  let producer!: ReadableStreamDefaultController<Uint8Array>;
  const response = new Response(new ReadableStream<Uint8Array>({
    start(controller) { producer = controller; },
  }));
  vi.mocked(fetch).mockResolvedValueOnce(response);
  const delta = vi.fn();
  let early!: () => void;
  const earlyReceived = new Promise<void>(resolve => { early = resolve; });
  const reply = vi.fn(() => early());
  let completed = false;
  const pending = chatStream("session", "Bonjour", undefined, undefined,
    new AbortController().signal, delta, reply).then(result => {
      completed = true;
      return result;
    });
  const line = JSON.stringify({ type: "delta", value: "Bonjour, ça va ?" }) + "\n";
  const bytes = encoder.encode(line);
  producer.enqueue(bytes.slice(0, 12));
  producer.enqueue(bytes.slice(12));
  producer.enqueue(encoder.encode(JSON.stringify({ type: "reply", value: "Bonjour, ça va ?" }) + "\n"));
  await earlyReceived;
  expect(delta).toHaveBeenCalledWith("Bonjour, ça va ?");
  expect(reply).toHaveBeenCalledOnce();
  expect(completed).toBe(false);
  producer.enqueue(encoder.encode(JSON.stringify({ type: "done", value: {
    reply: "Bonjour, ça va ?", correction: "", mode: "ai",
  } }) + "\n"));
  producer.close();
  expect((await pending).reply).toBe("Bonjour, ça va ?");
});
