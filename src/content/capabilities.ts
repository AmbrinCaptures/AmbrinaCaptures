export type Capability = {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  includes: string[];
};

export const capabilities: Capability[] = [
  {
    slug: "sports-documentary",
    title: "Sports & Documentary Production",
    summary: "Athlete stories, season films, documentary features, event coverage and sports storytelling with real emotional weight.",
    outcome: "Films your athletes and fans return to long after the season, because they show what it was like to be there.",
    includes: ["Athlete profiles", "Season and senior films", "Documentary features", "Event and tournament coverage", "Same-day highlights"],
  },
  {
    slug: "brand-campaign",
    title: "Brand & Campaign Production",
    summary: "Commercial video, branded storytelling and campaign assets built around what your organization needs to achieve.",
    outcome: "Campaign work rooted in real athletes and real moments, cut for every channel it needs to run on.",
    includes: ["Campaign films", "Product and launch content", "Social-first campaign assets", "Recruitment and ticketing content", "Sponsor deliverables"],
  },
  {
    slug: "post-production",
    title: "Post-Production",
    summary: "Video editing, color grading, sound design, short-form content, campaign edits and editorial support.",
    outcome: "An editor who understands sport and pace, and delivers on deadline when the schedule moves.",
    includes: ["Athlete highlight mixtapes", "Long and short-form editing", "Color grading", "Sound design", "Social cutdowns", "Overflow editing for in-house teams"],
  },
  {
    slug: "photography",
    title: "Photography",
    summary: "Sports, family sessions, headshots, portraits, commercial imagery and athlete branding.",
    outcome: "Images with the same eye as the films, so stills and motion feel like one campaign.",
    includes: ["Game and event photography", "Family sessions", "Headshots", "Portraits and athlete portraits", "Media day", "Commercial and product stills"],
  },
];

export const partnerships = [
  { title: "External creative partner", text: "A dedicated creative lead for teams without a full in-house video department." },
  { title: "Recurring production partner", text: "Monthly or seasonal production with one consistent visual voice across every release." },
  { title: "Independent campaign producer", text: "Concept to delivery for a single campaign, launch or tentpole moment." },
  { title: "Overflow editorial resource", text: "Extra editing capacity for in-house teams during playoffs, launches and peak seasons." },
  { title: "Sports storytelling specialist", text: "Athlete and season stories for organizations that want more than highlights." },
] as const;
