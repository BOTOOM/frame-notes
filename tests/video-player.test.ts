import { afterEach, describe, expect, it, vi } from "vitest";
import { createVideoPlayerAdapter } from "../apps/extension/src/review/video-player";
import type { NoteSession } from "../apps/extension/src/session";

function stubAnimationFrames() {
  let nextFrameId = 0;
  const frames = new Map<number, FrameRequestCallback>();
  vi.stubGlobal("window", {
    requestAnimationFrame(callback: FrameRequestCallback) {
      const id = ++nextFrameId;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame(id: number) {
      frames.delete(id);
    },
  });

  return () => {
    const pendingFrames = [...frames.entries()];
    frames.clear();
    for (const [, callback] of pendingFrames) callback(0);
  };
}

class FakeVideo {
  duration = 10;
  paused = false;
  seeking = false;
  pendingTime: number | null = null;
  private current = 1.304;
  private listeners = new Map<string, Set<EventListenerOrEventListenerObject>>();

  get currentTime(): number {
    return this.current;
  }

  set currentTime(value: number) {
    this.pendingTime = value;
    this.seeking = true;
  }

  addEventListener(type: string, listener: EventListenerOrEventListenerObject): void {
    const listeners = this.listeners.get(type) ?? new Set();
    listeners.add(listener);
    this.listeners.set(type, listeners);
  }

  removeEventListener(type: string, listener: EventListenerOrEventListenerObject): void {
    this.listeners.get(type)?.delete(listener);
  }

  pause(): void {
    this.paused = true;
    this.dispatch("pause");
  }

  play(): Promise<void> {
    this.paused = false;
    this.dispatch("play");
    return Promise.resolve();
  }

  private dispatch(type: string): void {
    const event = new Event(type);
    for (const listener of this.listeners.get(type) ?? []) {
      if (typeof listener === "function") listener(event);
      else listener.handleEvent(event);
    }
  }
}

class FrameCallbackVideo extends FakeVideo {
  playbackRate = 1;
  private frameCallback: VideoFrameRequestCallback | null = null;
  private nextFrameCallbackId = 0;

  requestVideoFrameCallback(callback: VideoFrameRequestCallback): number {
    this.frameCallback = callback;
    return ++this.nextFrameCallbackId;
  }

  cancelVideoFrameCallback(): void {
    this.frameCallback = null;
  }

  emitFrame(mediaTime: number, presentedFrames: number): void {
    const callback = this.frameCallback;
    this.frameCallback = null;
    callback?.(0, {
      expectedDisplayTime: 0,
      height: 0,
      mediaTime,
      presentationTime: 0,
      presentedFrames,
      width: 0,
    });
  }
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("video player adapter", () => {
  it("snaps paused time and publishes the snapped value before seeking completes", () => {
    const flushAnimationFrame = stubAnimationFrames();
    const video = new FakeVideo();
    const setPlayerState = vi.fn();
    const session = { setPlayerState } as unknown as NoteSession;
    const adapter = createVideoPlayerAdapter(
      video as unknown as HTMLVideoElement,
      session,
      () => 25,
    );

    flushAnimationFrame();
    expect(setPlayerState).toHaveBeenLastCalledWith(
      expect.objectContaining({ currentTime: 1.304, paused: false }),
    );
    expect(video.pendingTime).toBeNull();

    adapter.command("pause");
    expect(video.pendingTime).toBeCloseTo(1.32);
    expect(video.currentTime).toBe(1.304);
    flushAnimationFrame();
    expect(setPlayerState).toHaveBeenLastCalledWith(
      expect.objectContaining({ currentTime: 1.32, paused: true }),
    );

    adapter.dispose();
  });

  it("ignores frame-rate samples from accelerated playback but keeps slowed playback", () => {
    stubAnimationFrames();
    const video = new FrameCallbackVideo();
    const onMediaTimeDelta = vi.fn();
    const adapter = createVideoPlayerAdapter(
      video as unknown as HTMLVideoElement,
      { setPlayerState: vi.fn() } as unknown as NoteSession,
      () => 60,
      onMediaTimeDelta,
    );
    const frameDuration = 1 / 60;

    void video.play();
    video.emitFrame(0, 1);
    video.emitFrame(frameDuration, 2);
    video.playbackRate = 0.5;
    video.emitFrame(frameDuration * 2, 3);
    video.playbackRate = 2;
    video.emitFrame(frameDuration * 4, 4);
    video.emitFrame(frameDuration * 6, 5);
    video.playbackRate = 0.5;
    video.emitFrame(frameDuration * 7, 6);
    video.emitFrame(frameDuration * 8, 7);

    expect(onMediaTimeDelta).toHaveBeenCalledTimes(3);
    for (const call of onMediaTimeDelta.mock.calls) expect(call[0]).toBeCloseTo(frameDuration);
    adapter.dispose();
  });
});
