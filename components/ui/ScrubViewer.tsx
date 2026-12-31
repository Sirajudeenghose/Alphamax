"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import type { ClientStory } from "@/lib/clients";

interface Props {
  story: ClientStory;
  /** Card position on screen; the video lifts out of it and glides back into it. */
  origin: DOMRect;
  onClose: () => void;
}

const OPEN_CLIP = "inset(0px 0px 0px 0px)";

const cardInset = (r: DOMRect, vw: number, vh: number) =>
  `inset(${r.top}px ${Math.max(0, vw - r.right)}px ${Math.max(0, vh - r.bottom)}px ${r.left}px)`;

/**
 * Uniform FLIP transform that seats the full-viewport video inside `origin`
 * without stretching or squishing its aspect ratio (paired with `cardInset`).
 */
const cardTransform = (r: DOMRect, vw: number, vh: number) => ({
  x: r.left + r.width / 2 - vw / 2,
  y: r.top + r.height / 2 - vh / 2,
  scale: Math.max(r.width / vw, r.height / vh, 0.1),
});

export function ScrubViewer({ story, origin, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<() => void>(onClose);
  const [loading, setLoading] = useState(true);
  // Only ever mounted after a click, so window is safe to read here.
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [src] = useState(() =>
    window.matchMedia("(max-width: 767px)").matches ? story.videoMobile : story.video
  );

  useEffect(() => {
    const dialog = dialogRef.current!;
    const backdrop = backdropRef.current!;
    const shell = shellRef.current!;
    const media = mediaRef.current!;
    const caption = captionRef.current!;
    const closeBtn = closeBtnRef.current!;
    const bar = barRef.current!;
    const scroller = scrollRef.current!;
    const video = videoRef.current!;

    // GSAP's touch scroll handling would swallow swipes meant for the viewer.
    const normalizer = ScrollTrigger.normalizeScroll();
    normalizer?.disable();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();

    let openTl: gsap.core.Timeline | undefined;
    let closeTl: gsap.core.Timeline | undefined;

    if (!reduced) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const fromClip = cardInset(origin, vw, vh);
      const fromPose = cardTransform(origin, vw, vh);

      // Immediate lift with silky exponential settle — avoids the sluggish
      // start/end stall of expo.inOut.
      openTl = gsap
        .timeline()
        .fromTo(
          backdrop,
          { opacity: 0 },
          { opacity: 1, duration: 0.42, ease: "power2.out" },
          0
        )
        .fromTo(
          shell,
          { clipPath: fromClip },
          {
            clipPath: OPEN_CLIP,
            duration: 0.62,
            ease: "expo.out",
            clearProps: "clipPath",
          },
          0
        )
        .fromTo(
          media,
          { x: fromPose.x, y: fromPose.y, scale: fromPose.scale },
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.62,
            ease: "expo.out",
            clearProps: "transform",
          },
          0
        )
        .fromTo(
          caption,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" },
          0.16
        )
        .fromTo(
          [closeBtn, bar],
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: "power2.out" },
          0.18
        )
        .fromTo(
          closeBtn,
          { scale: 0.88 },
          { scale: 1, duration: 0.36, ease: "power3.out" },
          0.18
        );
    }

    let closing = false;
    closeRef.current = () => {
      if (closing) return;
      closing = true;
      if (reduced) return onClose();

      openTl?.kill();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const toClip = cardInset(origin, vw, vh);
      const toPose = cardTransform(origin, vw, vh);

      closeTl = gsap
        .timeline({ onComplete: onClose })
        .fromTo(
          [caption, closeBtn, bar],
          { opacity: 1 },
          { opacity: 0, duration: 0.16, ease: "power2.in" },
          0
        )
        .fromTo(
          caption,
          { y: 0 },
          { y: 12, duration: 0.16, ease: "power2.in" },
          0
        )
        .fromTo(
          shell,
          { clipPath: OPEN_CLIP },
          { clipPath: toClip, duration: 0.44, ease: "power3.inOut" },
          0.02
        )
        .fromTo(
          media,
          { x: 0, y: 0, scale: 1 },
          { x: toPose.x, y: toPose.y, scale: toPose.scale, duration: 0.44, ease: "power3.inOut" },
          0.02
        )
        .fromTo(
          backdrop,
          { opacity: 1 },
          { opacity: 0, duration: 0.36, ease: "power2.inOut" },
          0.1
        );
    };

    // Start streaming immediately via faststart, then swap to a full in-memory
    // blob URL in the background so seeking never stalls on network range reads.
    video.src = src;
    const abort = new AbortController();
    let blobUrl = "";
    fetch(src, { signal: abort.signal })
      .then((res) => (res.ok ? res.blob() : Promise.reject(res.status)))
      .then((blob) => {
        if (abort.signal.aborted) return;
        blobUrl = URL.createObjectURL(blob);
        const wantedTime = video.currentTime;
        video.src = blobUrl;
        video.addEventListener(
          "loadedmetadata",
          () => {
            video.currentTime = wantedTime;
          },
          { once: true }
        );
      })
      .catch(() => {
        // Keep streaming directly from `src` if blob preload fails or aborts.
      });

    // Ease the playhead towards the scroll position, one seek at a time.
    let current = 0;
    let frame = 0;
    const tick = () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      const progress = max > 0 ? scroller.scrollTop / max : 0;
      bar.style.transform = `scaleX(${progress})`;
      if (!reduced && video.duration) {
        current += (progress * (video.duration - 0.05) - current) * 0.14;
        if (!video.seeking && Math.abs(video.currentTime - current) > 0.02) {
          video.currentTime = current;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      abort.abort();
      openTl?.kill();
      closeTl?.kill();
      gsap.killTweensOf([backdrop, shell, media, caption, closeBtn, bar]);
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      dialog.close();
      document.documentElement.style.overflow = overflow;
      normalizer?.enable();
    };
  }, [src, origin, reduced, onClose]);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={`${story.name} video`}
      onCancel={(e) => {
        e.preventDefault();
        closeRef.current();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      {/* Fading dark backdrop behind the expanding media shell */}
      <div
        ref={backdropRef}
        className="pointer-events-none fixed inset-0 bg-black"
        aria-hidden="true"
      />

      {/* Clipped shell that opens from the card bounds to full viewport */}
      <div ref={shellRef} className="fixed inset-0 overflow-hidden will-change-[clip-path]">
        <div ref={scrollRef} className="h-full overflow-y-auto overscroll-contain">
          <div style={{ height: reduced ? "100%" : "500%" }}>
            <div className="sticky top-0 h-dvh overflow-hidden">
              <div ref={mediaRef} className="h-full w-full will-change-transform">
                <video
                  ref={videoRef}
                  poster={story.poster}
                  muted
                  playsInline
                  preload="auto"
                  controls={reduced}
                  onLoadedData={() => setLoading(false)}
                  onLoadedMetadata={(e) => {
                    // iOS only allows seeking after a video has been played once.
                    const v = e.currentTarget;
                    v.play().then(() => v.pause()).catch(() => {});
                  }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                ref={captionRef}
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-6 pb-8 pt-24 will-change-transform"
              >
                <h4 className="text-2xl font-light">{story.name}</h4>
                <p className="mt-1 text-sm font-light text-neutral-300">{story.detail}</p>
                <p className="mt-3 text-xs text-neutral-400" aria-live="polite">
                  {loading ? "Loading video…" : reduced ? "" : "Scroll to play"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={barRef}
        className="absolute left-0 top-0 h-0.5 w-full origin-left bg-amber-400"
        style={{ transform: "scaleX(0)" }}
      />
      <button
        ref={closeBtnRef}
        type="button"
        onClick={() => closeRef.current()}
        aria-label="Close video"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 backdrop-blur-xs transition-colors hover:bg-black/75"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
    </dialog>,
    document.body
  );
}
