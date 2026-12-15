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
  /** A silent clip that loops while on screen, with no controls but a pause button. */
  loop?: boolean;
  alt: string;
  width: number;
  height: number;
  note?: string;
};

export type MediaAsset = ImageAsset | VideoAsset;

/** A silent looping clip from /public/media/video, with its poster frame beside it. */
export const clip = (file: string, alt: string, width: number, height: number): VideoAsset => ({
  kind: "video",
  src: `/media/video/${file}.mp4`,
  poster: `/media/video/${file}.jpg`,
  loop: true,
  alt,
  width,
  height,
});

const img = (alt: string, width: number, height: number, note?: string, src?: string): ImageAsset => ({
  kind: "image",
  alt,
  width,
  height,
  note,
  src,
});

export const media = {
  /** Home page opening: a silent drone loop. Swap for a still with img(...) any time. */
  hero: clip(
    "hero-aerial-loop",
    "Drone shot of a team gathered on a desert hilltop at sunset above a Phoenix-area neighborhood",
    1600,
    900,
  ),

  founderPortrait: img(
    "Ambrina Zahara smiling with a cinema camera on her shoulder",
    768,
    1024,
    "Send the full-size original of this portrait when you can; this copy is 768×1024.",
    "/media/founder-portrait.jpg",
  ),

  founderAtWork: img(
    "Ambrina filming from the baseline",
    1600,
    2000,
    "Behind-the-scenes portrait of you working, 1600×2000 (4:5).",
  ),

  manifestoStill: clip("manifesto-loop", "A coach and player embrace on a football field at golden hour", 1280, 720),

  // Work page: featured film and clips.
  section7Recap: {
    kind: "video",
    src: "/media/video/section7-recap.mp4",
    poster: "/media/video/section7-recap.jpg",
    alt: "Section 7 basketball showcase recap film",
    width: 1280,
    height: 720,
  } as VideoAsset,
  sunsPregame: clip("suns-pregame-loop", "Black-and-white pregame warmups on an NBA court", 600, 800),
  sunsDunks: clip("suns-dunks-loop", "Phoenix Suns game action and a dunk", 960, 540),
  sunsBench: clip("suns-bench-loop", "A Phoenix Suns player on the bench before a game", 960, 540),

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
