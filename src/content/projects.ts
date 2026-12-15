import { clip, sizes, type ImageAsset, type MediaAsset } from "./media";

/**
 * Portfolio content.
 *
 * Rules that keep the site honest:
 * - `relationship` must reflect how the work happened. Staff roles and event
 *   coverage are not AmbrinaCaptures clients.
 * - Only add results you can verify. Results with `verified: false` are
 *   stored but never shown.
 * - A case study page is built for every project that has `caseStudy`.
 *   While `status` is "draft" the page shows labeled placeholders, is
 *   hidden from search engines and is not linked from the site. Set it to
 *   "published" once the real copy and media are in.
 * - Set `published: false` to keep a project out of the site entirely.
 */

export const disciplines = [
  "Sports storytelling",
  "Campaigns & branded content",
  "Documentary",
  "Photography",
  "Editing",
] as const;
export type Discipline = (typeof disciplines)[number];

export type Relationship = "Staff role" | "Event coverage" | "Independent client" | "Original production";

export type Deliverable = {
  title: string;
  /** Vimeo or YouTube video id. */
  embed?: { provider: "vimeo" | "youtube"; id: string };
  /** Or a self-hosted video / still. */
  asset?: MediaAsset;
};

export type Result = { label: string; value: string; verified: boolean; source?: string };

export type CaseStudy = {
  status: "draft" | "published";
  hero: MediaAsset;
  overview?: string;
  scope: string[];
  responsibilities: string[];
  challenge?: string;
  approach?: string;
  deliverables: Deliverable[];
  bts: ImageAsset[];
  results: Result[];
};

export type Project = {
  slug: string;
  title: string;
  organization: string;
  relationship: Relationship;
  disciplines: Discipline[];
  role: string;
  /** Leave undefined when unsure. Never guess. */
  year?: string;
  location?: string;
  summary: string;
  cover: MediaAsset;
  /** Position in the home page's Selected Work (1 = first). */
  featured?: number;
  published: boolean;
  caseStudy?: CaseStudy;
};

const cover = (title: string, note?: string): ImageAsset => ({
  kind: "image",
  alt: `${title}, project still`,
  ...sizes.cover,
  note: note ?? "Strongest single frame from this project, 2400×1350 (16:9).",
});

const portrait = (title: string, note?: string): ImageAsset => ({
  kind: "image",
  alt: `${title}, portrait still`,
  ...sizes.portrait,
  note: note ?? "Vertical frame from this project, 1600×2000 (4:5).",
});

const bts = (title: string, n: number): ImageAsset[] =>
  Array.from({ length: n }, (_, i) => ({
    kind: "image",
    alt: `${title}, behind the scenes ${i + 1}`,
    ...sizes.bts,
    note: "Behind-the-scenes photo, 1600×1200 (4:3).",
  }));

const heroFor = (title: string): MediaAsset => ({
  kind: "image",
  alt: `${title}, opening frame`,
  ...sizes.hero,
  note: "Full-screen opening frame or loop, 2560×1440 (16:9). Video works too.",
});

export const projects: Project[] = [
  {
    slug: "nike-eybl-girls",
    title: "Nike EYBL Girls",
    organization: "Nike EYBL Girls circuit",
    relationship: "Event coverage",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Videographer and editor",
    year: "2025",
    location: "National",
    summary:
      "Traveling the circuit to film elite girls' basketball, with short-form social content and game coverage delivered the same day.",
    cover: cover("Nike EYBL Girls"),
    featured: 3,
    published: true,
    caseStudy: {
      status: "draft",
      hero: heroFor("Nike EYBL Girls"),
      scope: ["Game coverage", "Same-day short-form social content"],
      responsibilities: ["Filming on site", "Editing", "Same-day delivery across a multi-city schedule"],
      deliverables: [{ title: "Featured edit" }, { title: "Social cutdowns" }],
      bts: bts("Nike EYBL Girls", 3),
      results: [],
    },
  },
  {
    slug: "phoenix-suns",
    title: "Phoenix Suns",
    organization: "Phoenix Suns",
    relationship: "Staff role",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Videographer and editor",
    location: "Phoenix",
    summary: "Videography and editing for the Phoenix Suns, working inside the team's content operation.",
    cover: clip("suns-pregame-loop", "Black-and-white pregame warmups on an NBA court", 600, 800),
    featured: 1,
    published: true,
  },
  {
    slug: "gcu-athletics",
    title: "Grand Canyon University Athletics",
    organization: "Grand Canyon University",
    relationship: "Staff role",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Videographer and editor",
    year: "2025–2026",
    location: "Phoenix",
    summary:
      "Videography and editing across 18 NCAA Division I programs, including content production for men's basketball.",
    cover: cover("Grand Canyon University Athletics"),
    featured: 4,
    published: true,
  },
  {
    slug: "phoenix-college-womens-basketball",
    title: "Phoenix College Women's Basketball",
    organization: "Phoenix College",
    relationship: "Independent client",
    disciplines: ["Sports storytelling", "Photography"],
    role: "Videographer and photographer",
    year: "2024–25",
    location: "Phoenix",
    summary:
      "Game recaps and complete photographic coverage of the women's program, used for promotion and team documentation.",
    cover: portrait("Phoenix College Women's Basketball"),
    featured: 5,
    published: true,
    caseStudy: {
      status: "draft",
      hero: heroFor("Phoenix College Women's Basketball"),
      scope: ["Game recaps", "Game and season photography"],
      responsibilities: ["Filming", "Editing", "Photography", "Delivery for promotional use"],
      deliverables: [{ title: "Season recap" }, { title: "Photo selects" }],
      bts: bts("Phoenix College Women's Basketball", 3),
      results: [],
    },
  },
  {
    slug: "mountain-ridge-flag-football",
    title: "Mountain Ridge Flag Football",
    organization: "Mountain Ridge Flag Football",
    relationship: "Independent client",
    disciplines: ["Sports storytelling", "Campaigns & branded content", "Photography"],
    role: "Content manager, director and editor",
    year: "2022–present",
    location: "Phoenix",
    summary:
      "An ongoing content partnership: game recaps, game-day graphics, season photography and promotion for the program's camps.",
    cover: cover("Mountain Ridge Flag Football"),
    published: true,
    caseStudy: {
      status: "draft",
      hero: heroFor("Mountain Ridge Flag Football"),
      scope: ["20+ game recaps", "Game-day graphics", "Game and season photography", "Camp promotion"],
      responsibilities: ["Content strategy", "Directing", "Editing", "Photography"],
      deliverables: [{ title: "Camp promo" }, { title: "Game recap" }],
      bts: bts("Mountain Ridge Flag Football", 3),
      results: [
        // From Ambrina's résumé. Confirm with the program, then set verified: true.
        { label: "Camp enrollment", value: "+35%", verified: false, source: "Program records" },
        { label: "Social following", value: "+60%", verified: false, source: "Program social accounts" },
      ],
    },
  },
  {
    slug: "section-7",
    title: "Section 7",
    organization: "Section 7 high school basketball showcase",
    relationship: "Event coverage",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Videographer",
    year: "2024",
    location: "Arizona",
    summary: "Same-day daily recaps from an elite high school basketball showcase, distributed through a local news station.",
    cover: clip("section7-loop", "Girls' basketball game at the Section 7 showcase", 960, 540),
    featured: 2,
    published: true,
  },
  {
    slug: "hoophall-west",
    title: "HoopHall West",
    organization: "HoopHall West",
    relationship: "Event coverage",
    disciplines: ["Sports storytelling"],
    role: "Videographer",
    summary: "Highlights and game footage from elite basketball competition, delivered to the event's media team.",
    cover: cover("HoopHall West"),
    published: true,
  },
  {
    slug: "pro-bowl",
    title: "Pro Bowl",
    organization: "Pro Bowl",
    relationship: "Event coverage",
    disciplines: ["Sports storytelling"],
    role: "Videographer",
    summary: "Videography on site at the Pro Bowl, focused on capturing the emotion in the crowd.",
    cover: cover("Pro Bowl"),
    published: true,
  },
  {
    slug: "east-mark-football",
    title: "East Mark Football",
    organization: "East Mark High School",
    relationship: "Independent client",
    disciplines: ["Sports storytelling"],
    role: "Videographer",
    year: "2024",
    location: "Mesa, Arizona",
    summary: "Weekly game recaps capturing Friday night football for the team and its community.",
    cover: cover("East Mark Football"),
    published: true,
  },
  {
    // Placeholder slot for your independent documentary. Fill in, then publish.
    slug: "documentary",
    title: "Documentary (title to come)",
    organization: "AmbrinaCaptures",
    relationship: "Original production",
    disciplines: ["Documentary"],
    role: "Director and editor",
    summary: "An independent sports documentary.",
    cover: cover("Documentary"),
    published: false,
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export const featuredProjects = publishedProjects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export const getProject = (slug: string) => publishedProjects.find((p) => p.slug === slug);

/** True when the project has a case study page that should be linked. */
export const hasLiveCaseStudy = (p: Project) => p.caseStudy?.status === "published";

export const relatedProjects = (p: Project, n = 3) =>
  publishedProjects
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, score: x.disciplines.filter((d) => p.disciplines.includes(d)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(({ x }) => x);
