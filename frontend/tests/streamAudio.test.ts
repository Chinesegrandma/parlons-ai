import { expect, it, vi } from "vitest";
import { canStreamMp3, prepareAudioSource } from "../lib/streamAudio";
import { endSilenceMs } from "../lib/silence";

class FakeBuffer extends EventTarget {
  chunks: Uint8Array[] = [];
  appendBuffer(chunk: Uint8Array) {
    this.chunks.push(chunk);
    this.dispatchEvent(new Event("updateend"));
  }
}

class FakeMediaSource extends EventTarget {
  static current: FakeMediaSource;
  static isTypeSupported = (mime: string) => mime === "audio/mpeg";
  readyState = "open";
  buffer = new FakeBuffer();
  constructor() {
    super();
    FakeMediaSource.current = this;
  }
  addSourceBuffer() { return this.buffer; }
  endOfStream() { this.readyState = "ended"; }
}

it("makes the first audio chunk available before the stream completes", async () => {
  vi.stubGlobal("MediaSource", FakeMediaSource);
  let producer!: ReadableStreamDefaultController<Uint8Array>;
  const response = new Response(new ReadableStream<Uint8Array>({
    start(controller) { producer = controller; },
  }), { headers: { "content-type": "audio/mpeg" } });
  const source = await prepareAudioSource(response, new AbortController().signal);
  let finished = false;
  void source.done.then(() => { finished = true; });
  FakeMediaSource.current.dispatchEvent(new Event("sourceopen"));
  producer.enqueue(new Uint8Array([1, 2]));
  await source.ready;
  expect(finished).toBe(false);
  expect(FakeMediaSource.current.buffer.chunks).toHaveLength(1);
  producer.enqueue(new Uint8Array([3]));
  producer.close();
  await source.done;
  expect(FakeMediaSource.current.buffer.chunks).toHaveLength(2);
  expect(FakeMediaSource.current.readyState).toBe("ended");
});

it("uses buffered audio for unsupported browsers", async () => {
  vi.stubGlobal("MediaSource", undefined);
  expect(canStreamMp3()).toBe(false);
  const source = await prepareAudioSource(new Response("audio", {
    headers: { "content-type": "audio/mpeg" },
  }), new AbortController().signal);
  await source.ready;
  await source.done;
  expect(source.url).toBe("blob:mock-audio");
});

it("retains a longer pause for short or hesitant learner utterances", () => {
  expect(endSilenceMs(500, 0)).toBe(1400);
  expect(endSilenceMs(4000, 800)).toBe(1400);
  expect(endSilenceMs(4000, 200)).toBe(1100);
});
