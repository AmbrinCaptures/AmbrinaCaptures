"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { VideoAsset } from "@/content/media";

/**
 * A silent looping clip that plays only while on screen, so visitors don't
 * download video they never see. Starts paused for reduced motion, and
 * always has a pause control (WCAG 2.2.2).
 */
export function AmbientVideo({ asset, className = "" }: { asset: VideoAsset; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const wantsPlay = choice ?? !reduce;
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!wantsPlay) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => setChoice(false));
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [wantsPlay]);

  return (
    <>
      <video
        ref={ref}
        className={`h-full w-full object-cover ${className}`}
        src={asset.src}
        poster={asset.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={asset.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setChoice(!playing);
        }}
        className="meta absolute bottom-3 right-3 z-10 min-h-9 bg-ink/70 px-3 text-ivory backdrop-blur-sm transition-colors hover:bg-ink"
        aria-label={playing ? `Pause ${asset.alt}` : `Play ${asset.alt}`}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </>
  );
}
