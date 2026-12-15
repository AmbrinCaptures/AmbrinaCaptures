import { clip, type MediaAsset } from "./media";

/**
 * "What I can capture for you" on the home page.
 * Each service shows one real sample and its own booking link. `type` is a
 * key of projectTypeLinks in src/lib/inquiry.ts, so the contact form opens
 * with that project type chosen.
 */
export type Service = {
  /** One of the four categories on the Capabilities page. */
  category: "Sports & Athletics" | "Commercial & Brand" | "Post-Production" | "Portraits & Lifestyle";
  title: string;
  text: string;
  cta: string;
  type?: string;
  media: MediaAsset;
  /** Where the sample came from, shown under the card. */
  sample: string;
};

const photo = (file: string, alt: string): MediaAsset => ({
  kind: "image",
  src: `/media/services/${file}.jpg`,
  alt,
  width: 1336,
  height: 2000,
});

export const services: Service[] = [
  {
    category: "Sports & Athletics",
    title: "Highlight mixtapes",
    text: "Your best plays, cut to music and ready to send to coaches and share with everyone else.",
    cta: "Book a mixtape",
    type: "mixtape",
    media: clip("mixtape-loop", "A girls' basketball player driving to the basket in a highlight edit", 540, 960),
    sample: "Sample: a player mixtape I shot and edited",
  },
  {
    category: "Commercial & Brand",
    title: "Brand and team videos",
    text: "Short films and social content for brands, teams and events, shot and edited start to finish.",
    cta: "Plan a video",
    type: "brand",
    media: clip("wilson-loop", "High school basketball players handling a Wilson ball during a game", 540, 960),
    sample: "Sample: Wilson game ball film I shot and edited at HoopHall West",
  },
  {
    category: "Portraits & Lifestyle",
    title: "Family sessions",
    text: "Relaxed, happy photos of the people you love. The kind you still frame years from now.",
    cta: "Book a family session",
    type: "family",
    media: photo("family", "A smiling family of three in matching red under a tree strung with lights"),
    sample: "Family session",
  },
  {
    category: "Portraits & Lifestyle",
    title: "Headshots",
    text: "Clean, confident headshots for your business, your team page or LinkedIn.",
    cta: "Book headshots",
    type: "headshots",
    media: photo("headshot-sofa", "A smiling woman in a black top relaxing on a cream sofa"),
    sample: "Headshot session",
  },
  {
    category: "Portraits & Lifestyle",
    title: "Portraits",
    text: "Senior, creative and personal portraits with a feeling behind them.",
    cta: "Book a portrait session",
    type: "portraits",
    media: photo("portrait", "A young woman in a brown dress standing in a field of yellow wildflowers in autumn"),
    sample: "Portrait session",
  },
];
