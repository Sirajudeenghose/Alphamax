"use client";

import { useEffect, useRef, useCallback, useState } from "react";

// ─── Feature detection (evaluated once at module scope) ──────────────────────

const isSupported = () =>
  typeof VideoDecoder !== "undefined" &&
  typeof EncodedVideoChunk !== "undefined" &&
  typeof OffscreenCanvas !== "undefined";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ClipSource {
  src: string;
  start: number;
  end: number;
}

interface UseWebCodecsTimelineOptions {
  clips: ClipSource[];
  /** false until the device is known, and when motion is reduced. */
  enabled: boolean;
  isMobile: boolean;
}

interface UseWebCodecsTimelineReturn {
  /** The canvas is created inside this element. */
  stageRef: React.RefObject<HTMLDivElement | null>;
  /** Primary clip (index 0) is drawable — its first frame is decoded and the
   *  canvas can take over. Clip 1 still loads in the background and becomes
   *  drawable without gating this. */
  ready: boolean;
  requestFrame: (virtualTime: number) => void;
  failed: boolean;
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useWebCodecsTimeline({
  clips,
  enabled,
  isMobile,
}: UseWebCodecsTimelineOptions): UseWebCodecsTimelineReturn {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const rafIdRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!enabled || !stage) return;
    if (!isSupported()) {
      queueMicrotask(() => setFailed(true));
      return;
    }

    // A canvas can be handed to a worker only once, so every run makes its own.
    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full";
    stage.appendChild(canvas);

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      return {
        width: Math.round(window.innerWidth * dpr),
        height: Math.round(window.innerHeight * dpr),
      };
    };

    let worker: Worker | null = null;
    const fail = (reason: unknown) => {
      console.error("WebCodecs failed:", reason);
      setFailed(true);
      worker?.terminate();
      workerRef.current = null;
    };

    try {
      worker = new Worker(
        new URL("../lib/webcodecs/timeline-worker.ts", import.meta.url),
        { type: "module" }
      );
      workerRef.current = worker;
      worker.onmessage = (e: MessageEvent) => {
        if (e.data.type === "ready" && e.data.index === 0) {
          setReady(true);
          // Catch up with any scrolling that happened while loading.
          worker?.postMessage({ type: "seek", virtualTime: timeRef.current });
        } else if (e.data.type === "error") {
          fail(e.data.message);
        }
      };
      worker.onerror = fail;

      const offscreen = canvas.transferControlToOffscreen();
      worker.postMessage(
        {
          type: "init",
          clips: clips.map((c) => ({ src: c.src, start: c.start, end: c.end })),
          canvas: offscreen,
          ...size(),
          isMobile,
        },
        [offscreen]
      );
    } catch (err) {
      queueMicrotask(() => fail(err));
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        workerRef.current?.postMessage({ type: "resize", ...size() });
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
      worker?.terminate();
      workerRef.current = null;
      canvas.remove();
      setReady(false);
      setFailed(false);
    };
  }, [enabled, clips, isMobile]);

  // Public: request a frame (rAF-coalesced)
  const requestFrame = useCallback((virtualTime: number) => {
    timeRef.current = virtualTime;
    if (rafIdRef.current) return;
    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = 0;
      workerRef.current?.postMessage({ type: "seek", virtualTime: timeRef.current });
    });
  }, []);

  return { stageRef, ready, requestFrame, failed };
}
