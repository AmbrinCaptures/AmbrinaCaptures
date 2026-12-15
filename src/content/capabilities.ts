export type Capability = {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  includes: string[];
};

/** Four categories, sports and commercial first. Every service I offer sits in one of them. */
export const capabilities: Capability[] = [
  {
    slug: "sports-athletics",
    title: "Sports & Athletics",
    summary: "Athlete features, season films, team campaigns and event coverage, told with real emotional weight.",
    outcome: "Films athletes, families and fans return to long after the season, because they show what it was like to be there.",
    includes: [
      "Athlete features and profiles",
      "Season and senior films",
      "Team campaigns",
      "Documentary features",
      "Game, event and tournament coverage",
      "Same-day highlights",
      "Athlete highlight mixtapes",
      "Game and event photography",
    ],
  },
  {
    slug: "commercial-brand",
    title: "Commercial & Brand",
    summary: "Brand films, promotional videos and recurring content production, built around what your organization needs to achieve.",
    outcome: "Work rooted in real people and real moments, cut for every channel it needs to run on.",
    includes: [
      "Brand films",
      "Promotional and launch videos",
      "Recurring monthly or seasonal content",
      "Social-first campaign assets",
      "Sponsor deliverables",
      "Recruitment and ticketing content",
      "Commercial and product stills",
    ],
  },
  {
    slug: "post-production",
    title: "Post-Production",
    summary: "Video editing, short-form content and overflow editing, from a single cut to a busy season.",
    outcome: "An editor who understands sport and pace, and delivers on deadline when the schedule moves.",
    includes: [
      "Long and short-form editing",
      "Short-form and social cutdowns",
      "Color grading",
      "Sound design",
      "Overflow editing for in-house teams",
    ],
  },
  {
    slug: "portraits-lifestyle",
    title: "Portraits & Lifestyle",
    summary: "Family photography, headshots and personal branding, relaxed and true to the people in them.",
    outcome: "Images with the same eye as the films. The kind you still frame years from now.",
    includes: ["Family sessions", "Headshots", "Personal branding", "Senior and creative portraits", "Athlete portraits"],
  },
];

export const partnerships = [
  { title: "External creative partner", text: "A dedicated creative lead for teams without a full in-house video department." },
  { title: "Recurring production partner", text: "Monthly or seasonal production with one consistent visual voice across every release." },
  { title: "Independent campaign producer", text: "Concept to delivery for a single campaign, launch or tentpole moment." },
  { title: "Overflow editorial resource", text: "Extra editing capacity for in-house teams during playoffs, launches and peak seasons." },
  { title: "Sports storytelling specialist", text: "Athlete and season stories for organizations that want more than highlights." },
] as const;
