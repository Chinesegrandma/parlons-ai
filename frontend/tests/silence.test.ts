import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { prepareSilence, releaseSilence, watchSilence } from "../lib/silence";
let now = 0,
  amplitude = 0;
let next: FrameRequestCallback | null = null;
const disconnect = vi.fn(),
  close = vi.fn().mockResolvedValue(undefined);
class Context {
  state = "running";
  resume = vi.fn().mockResolvedValue(undefined);
  close = close;
  createAnalyser() {
    return {
      fftSize: 1024,
      getFloatTimeDomainData: (data: Float32Array) => data.fill(amplitude),
    };
  }
  createMediaStreamSource() {
    return { connect: vi.fn(), disconnect };
  }
}
function tick(time: number, value: number) {
  now = time;
  amplitude = value;
  const callback = next;
  next = null;
  callback?.(time);
}
beforeEach(() => {
  now = 0;
  amplitude = 0;
  next = null;
  disconnect.mockClear();
  close.mockClear();
  close.mockResolvedValue(undefined);
  vi.stubGlobal("AudioContext", Context);
  vi.spyOn(performance, "now").mockImplementation(() => now);
  vi.stubGlobal(
    "requestAnimationFrame",
    vi.fn((callback: FrameRequestCallback) => {
      next = callback;
      return 1;
    }),
  );
  vi.stubGlobal(
    "cancelAnimationFrame",
    vi.fn(() => {
      next = null;
    }),
  );
});
afterEach(() => releaseSilence());
it("waits for actual speech and a sustained pause instead of uploading ambient silence", () => {
  const end = vi.fn(),
    empty = vi.fn();
  prepareSilence();
  const stop = watchSilence({} as MediaStream, end, empty);
  tick(1000, 0);
  expect(end).not.toHaveBeenCalled();
  tick(1100, 0.03);
  tick(1200, 0.03);
  tick(1300, 0.03);
  tick(3700, 0);
  expect(end).not.toHaveBeenCalled();
  tick(3800, 0);
  expect(end).toHaveBeenCalledOnce();
  expect(empty).not.toHaveBeenCalled();
  stop();
  expect(disconnect).toHaveBeenCalledOnce();
});
it("offers help first, then times out without speech and closes detector resources on release", () => {
  const end = vi.fn(),
    empty = vi.fn();
  const onIdle = vi.fn();
  watchSilence({} as MediaStream, end, empty, { onIdle });
  tick(12000, 0);
  tick(13000, 0);
  expect(onIdle).toHaveBeenCalledOnce();
  expect(empty).not.toHaveBeenCalled();
  tick(55000, 0);
  expect(empty).toHaveBeenCalledOnce();
  expect(end).not.toHaveBeenCalled();
  releaseSilence();
  expect(close).toHaveBeenCalledOnce();
});
it("cancellation cannot emit a late end-of-turn", () => {
  const end = vi.fn(),
    empty = vi.fn();
  const stop = watchSilence({} as MediaStream, end, empty);
  stop();
  tick(56000, 0);
  expect(end).not.toHaveBeenCalled();
  expect(empty).not.toHaveBeenCalled();
});

it("respects the learner's own pause length", () => {
  const end = vi.fn();
  watchSilence({} as MediaStream, end, vi.fn(), { pauseMs: 4000 });
  tick(1000, 0);
  for (let at = 1100; at <= 1500; at += 100) tick(at, 0.08);
  tick(5400, 0);
  expect(end).not.toHaveBeenCalled();
  tick(5500, 0);
  expect(end).toHaveBeenCalledOnce();
});
it("ignores a steady hum and short knocks, but still hears speech above them", () => {
  const end = vi.fn(),
    empty = vi.fn();
  watchSilence({} as MediaStream, end, empty);
  let at = 0;
  const run = (ms: number, value: number) => {
    for (const until = at + ms; at < until;) tick((at += 50), value);
  };
  run(6000, 0.018);
  for (let knock = 0; knock < 5; knock++) {
    run(100, 0.2);
    run(1500, 0.018);
  }
  run(4000, 0.018);
  expect(end).not.toHaveBeenCalled();
  run(1500, 0.09);
  run(2600, 0.018);
  expect(end).toHaveBeenCalledOnce();
  expect(empty).not.toHaveBeenCalled();
});
