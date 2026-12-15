/**
 * Central media registry.
 *
 * Every image and video on the site is defined here. To replace a
 * placeholder:
 *   1. Put the file in /public/media (or host the video on Vimeo, YouTube,
 *      Mux or Cloudinary).
 *   2. Set `src` below to "/media/your-file.jpg" (or the full video URL).
 *   3. Keep width and height equal to the real file's pixel size.
 * Any asset without `src` renders as a clearly labeled placeholder that
 * shows the recommended size.
 */

export type ImageAsset = {
  kind: "image";
  src?: string;
  alt: string;
  width: number;
  height: number;
  /** Shown on the placeholder only, to say what belongs here. */
  note?: string;
};

export type VideoAsset = {
  kind: "video";
  /** A self-hosted .mp4/.webm URL. For Vimeo/YouTube use `embed` on a deliverable. */
  src?: string;
  /** Poster image shown before playback and when motion is reduced. */
  poster?: string;
  alt: string;
  width: number;
  height: number;
  note?: string;
};

export type MediaAsset = ImageAsset | VideoAsset;

const img = (alt: string, width: number, height: number, note?: string, src?: string): ImageAsset => ({
  kind: "image",
  alt,
  width,
  height,
  note,
  src,
});

export const media = {
  heroReel: {
    kind: "video",
    src: undefined,
    poster: undefined,
    alt: "AmbrinaCaptures showreel",
    width: 1920,
    height: 1080,
    note: "Showreel loop, 20 to 40 seconds, MP4 (H.264) under 8 MB, no audio needed. Add a 1920×1080 poster frame.",
  } as VideoAsset,

  founderPortrait: img(
    "Ambrina Zahara courtside with her camera",
    405,
    451,
    "Replace with a high-resolution editorial portrait, 1600×2000 (4:5).",
    "/media/founder-courtside.jpg",
  ),

  founderAtWork: img(
    "Ambrina filming from the baseline",
    1600,
    2000,
    "Behind-the-scenes portrait of you working, 1600×2000 (4:5).",
  ),

  manifestoStill: img(
    "A quiet moment after the final whistle",
    2400,
    1350,
    "A quiet, human frame: an embrace, an empty gym, a parent in the stands. 2400×1350 (16:9).",
  ),

  ogImage: img("AmbrinaCaptures", 1200, 630, "Social share image, 1200×630."),
} as const;

/** Recommended sizes for project media, used by projects.ts */
export const sizes = {
  cover: { width: 2400, height: 1350 }, // 16:9 landscape cover
  portrait: { width: 1600, height: 2000 }, // 4:5 portrait
  hero: { width: 2560, height: 1440 }, // full-screen case study opening
  bts: { width: 1600, height: 1200 }, // 4:3 behind-the-scenes
} as const;

export function ratioLabel(w: number, h: number) {
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const g = gcd(w, h);
  const rw = w / g;
  const rh = h / g;
  // Collapse near-standard ratios into familiar labels.
  const r = w / h;
  if (Math.abs(r - 16 / 9) < 0.02) return "16:9";
  if (Math.abs(r - 4 / 5) < 0.02) return "4:5";
  if (Math.abs(r - 4 / 3) < 0.02) return "4:3";
  if (Math.abs(r - 1) < 0.02) return "1:1";
  return `${rw}:${rh}`;
}
