"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { media } from "@/content/media";

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");
function timecode(ms: number) {
  const totalFrames = Math.floor((ms / 1000) * FPS);
  const f = totalFrames % FPS;
  const s = Math.floor(totalFrames / FPS);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
}

/**
 * Full-bleed hero background: the showreel when supplied, otherwise a
 * labeled placeholder. A running timecode marks the moment passing; it is
 * the site's recurring motif. Includes a pause control (WCAG 2.2.2).
 */
export function HeroReel() {
  const reel = media.heroReel;
  const reduce = useReducedMotion();
  // Until the visitor chooses, play unless they prefer reduced motion.
  const [choice, setPlaying] = useState<boolean | null>(null);
  const playing = choice ?? !reduce;
  const [tc, setTc] = useState("00:00:00:00");
  const video = useRef<HTMLVideoElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const v = video.current;
    if (v) {
      if (playing) v.play().catch(() => setPlaying(false));
      else v.pause();
    }
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      setTc(timecode(elapsed.current));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      {reel.src ? (
        <video
          ref={video}
          className="h-full w-full object-cover"
          src={reel.src}
          poster={reel.poster}
          muted
          loop
          playsInline
          autoPlay={!reduce}
          preload="metadata"
          aria-hidden="true"
        />
      ) : (
        <div className="placeholder absolute inset-0" aria-hidden="true">
          <div className="shell absolute inset-x-0 top-20 flex justify-end sm:top-28">
            <div className="max-w-xs text-right">
              <p className="meta rec">Showreel placeholder</p>
              <p className="meta mt-2 hidden sm:block">{reel.note}</p>
            </div>
          </div>
        </div>
      )}

      {/* Legibility: a quiet vignette, heavier at the bottom where the type sits. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgb(12 12 12 / 0.55) 0%, rgb(12 12 12 / 0.05) 30%, rgb(12 12 12 / 0.25) 60%, rgb(12 12 12 / 0.92) 100%)",
        }}
      />

      <div className="shell absolute inset-x-0 bottom-6 z-10 flex items-center justify-end gap-5">
        <span className="meta rec tabular-nums" aria-hidden="true">
          TC {tc}
        </span>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className="meta min-h-11 border border-ivory/30 px-3 text-ivory transition-colors hover:border-ivory"
          aria-label={playing ? "Pause background motion" : "Play background motion"}
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
