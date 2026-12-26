import { clip, media, sizes, type ImageAsset, type MediaAsset } from "./media";

/**
 * Portfolio content.
 *
 * Rules that keep the site honest:
 * - `relationship` must reflect how the work happened. Employment, internships
 *   and event coverage are not AmbrinaCaptures clients. "Independent client"
 *   means the client hired AmbrinaCaptures directly.
 * - Only add results you can verify. Results with `verified: false` are
 *   stored but never shown.
 * - A project's `cover` is optional. Without one it shows as text only.
 * - A case study page goes live only when `caseStudy.status` is
 *   "published". Drafts are kept here for later and are not shown at all.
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

export type Relationship = "Employment" | "Internship" | "Event coverage" | "Independent client" | "Original production";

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
  /** How the role grew over the years, oldest first. */
  progression?: { year: string; role: string }[];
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
  /** Photo or clip for the project. Leave out and the project shows as text only. */
  cover?: MediaAsset;
  /** Position in the home page's Selected Work (1 = first). */
  featured?: number;
  published: boolean;
  caseStudy?: CaseStudy;
};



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
    disciplines: ["Sports storytelling", "Campaigns & branded content", "Editing"],
    role: "Videographer and editor",
    year: "2025 and 2026",
    location: "National",
    summary:
      "Traveling the Nike EYBL Girls circuit in 2025 and 2026, focused on player mixtapes and content for the Dick's Sporting Goods sponsorship.",
    cover: clip("eybl-loop", "Girls' basketball players in pink and red uniforms battling for the ball at a Nike EYBL session", 540, 960),
    featured: 3,
    published: true,
    caseStudy: {
      status: "published",
      hero: clip("eybl-hero-loop", "Girls' basketball players running the floor at a Nike EYBL session in Las Vegas", 1080, 608),
      overview:
        "I worked the Nike EYBL Girls circuit in 2025 and 2026 as a videographer and editor. My focus was player mixtapes and content for the Dick's Sporting Goods sponsorship: filming the games and the celebrations, then cutting them into edits players could share. Below are the circuit reel and a sponsorship piece from the Dick's Sporting Goods lounge, both shot and edited by me.",
      scope: ["Player mixtapes", "Dick's Sporting Goods sponsorship content", "Event reel"],
      responsibilities: ["Filming on site", "Editing"],
      deliverables: [
        {
          title: "EYCL x EYBL reel (sound on)",
          asset: {
            kind: "video",
            src: "/media/video/eybl-reel.mp4",
            poster: "/media/video/eybl-reel.jpg",
            seconds: 61,
            uploaded: "2026-12-15",
            alt: "Vertical reel of girls' basketball games, celebrations and team moments on the Nike EYBL circuit",
            width: 720,
            height: 1280,
          },
        },
        {
          title: "Dick's Sporting Goods sponsorship content (sound on)",
          asset: {
            kind: "video",
            src: "/media/video/eybl-dsg.mp4",
            poster: "/media/video/eybl-dsg.jpg",
            seconds: 43,
            uploaded: "2026-12-15",
            alt: "Vertical film of players relaxing and recovering in the Dick's Sporting Goods lounge and competing on the Nike EYBL circuit",
            width: 720,
            height: 1280,
          },
        },
      ],
      bts: [],
      results: [],
    },
  },
  {
    slug: "phoenix-suns",
    title: "Phoenix Suns",
    organization: "Phoenix Suns",
    relationship: "Internship",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Videographer and editor",
    location: "Phoenix",
    summary: "Videography and editing as an intern inside the Phoenix Suns' own content team.",
    cover: clip("suns-dunks-loop", "Phoenix Suns game action and a dunk", 960, 540),
    featured: 1,
    published: true,
  },
  {
    slug: "gcu-athletics",
    title: "Grand Canyon University Athletics",
    organization: "Grand Canyon University",
    relationship: "Employment",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Videographer and editor",
    year: "2025–2026",
    location: "Phoenix",
    summary:
      "Videography and editing across all 18 NCAA Division I programs, including content production for men's basketball.",
    cover: clip("gcu-pregame-loop", "Black-and-white pregame warmups for GCU men's basketball", 600, 800),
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
      "An ongoing content partnership: game recaps, season photography and promotion for the program's camps.",
    cover: clip("ridge-loop", "A Mountain Ridge flag football player holding a ball on a hilltop at sunset above Phoenix", 960, 540),
    published: true,
    caseStudy: {
      status: "published",
      hero: clip("ridge-hero-loop", "Mountain Ridge flag football players at sunset on a hilltop above Phoenix, then game action under the lights", 1600, 900),
      overview:
        "I've been Mountain Ridge Flag Football's content manager, director and editor since 2022, hired directly through AmbrinaCaptures. Each season I cover the games, shoot the team, and make the recaps and camp promotion the program shares. The 2026 season hype video below brings it together: player portraits at sunset on the hill, game action under the lights, and the team together.",
      scope: ["20+ game recaps", "Game and season photography", "Camp promotion", "Season hype video"],
      responsibilities: ["Content strategy", "Directing", "Editing", "Photography"],
      deliverables: [
        {
          title: "2026 season hype video (sound on)",
          asset: {
            kind: "video",
            src: "/media/video/ridge-hype-2026.mp4",
            poster: "/media/video/ridge-hype-2026.jpg",
            seconds: 53,
            uploaded: "2026-12-15",
            alt: "Mountain Ridge flag football 2026 hype video: player portraits at sunset, night game action and team celebrations",
            width: 1280,
            height: 720,
          },
        },
      ],
      bts: [],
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
    role: "Intern to lead videographer and editor",
    year: "2024–2026",
    location: "Arizona",
    summary:
      "Same-day highlights and daily recaps from an elite high school basketball showcase, where I grew from intern to lead videographer and editor.",
    cover: clip("section7-loop", "High school basketball game at the Section 7 showcase", 960, 540),
    featured: 2,
    published: true,
    caseStudy: {
      status: "published",
      hero: clip("section7-hero-loop", "Players running the floor during a Section 7 showcase game", 1600, 900),
      overview:
        "Section 7 is a multi-day showcase for elite high school basketball, and I've grown with it: intern in 2024, videographer in 2025, and lead videographer and editor in 2026. As lead, I turned around same-day highlights while the games were still being played, along with daily recaps that showcased every part of the event: the games, the benches, the crowd and the moments in between. The recaps were shared through a local news station, so players, families and fans could relive each day that night.",
      challenge:
        "Games all day and a finished recap due the same day. There is no second take on a big play, and no extra day to edit.",
      approach:
        "I filmed with the edit in mind: wide enough to follow the play, close enough to catch the bench and the crowd reacting. Then I cut each day down to its biggest moments and the emotion around them, so the recap felt like being in the gym.",
      scope: ["Same-day highlights", "Daily recap films", "Full event coverage"],
      responsibilities: ["Lead videography (2026)", "Editing", "Same-day delivery"],
      progression: [
        { year: "2024", role: "Intern" },
        { year: "2025", role: "Videographer" },
        { year: "2026", role: "Lead videographer and editor" },
      ],
      deliverables: [{ title: "Showcase recap (sound on)", asset: media.section7Recap }],
      bts: [],
      results: [],
    },
  },
  {
    slug: "hoophall-west",
    title: "HoopHall West",
    organization: "HoopHall West",
    relationship: "Event coverage",
    disciplines: ["Sports storytelling", "Editing"],
    role: "Lead videographer and editor",
    year: "2026",
    summary: "Highlights and game footage from elite basketball competition, filmed and edited for the event's media team.",
    cover: clip("wilson-loop", "A high school player handling a Wilson basketball during a game", 540, 960),
    published: true,
    caseStudy: {
      status: "published",
      hero: clip("hoophall-hero-loop", "A high school player rising for a jump shot at HoopHall West", 1600, 900),
      overview:
        "At HoopHall West in January 2026 I was the lead videographer and editor, filming games and turning them into highlights for the event's media team. That included a short vertical film built around the Wilson game ball.",
      challenge:
        "Back-to-back games with some of the best high school players in the country, and one chance to catch each moment as it happens.",
      approach:
        "For the Wilson film I stayed close to the ball: the grip, the handle, the net. Short, rhythmic cuts timed to the sound of the game, framed for a phone screen.",
      scope: ["Game coverage", "Highlights", "Vertical film for social"],
      responsibilities: ["Lead videography", "Editing"],
      deliverables: [
        {
          title: "Wilson game ball film (sound on)",
          asset: {
            kind: "video",
            src: "/media/video/wilson-film.mp4",
            poster: "/media/video/wilson-film.jpg",
            seconds: 25,
            uploaded: "2026-12-15",
            alt: "Vertical film of high school players with the Wilson game ball at HoopHall West",
            width: 720,
            height: 1280,
          },
        },
      ],
      bts: [],
      results: [],
    },
  },
  {
    slug: "pro-bowl",
    title: "Pro Bowl",
    organization: "Pro Bowl",
    relationship: "Event coverage",
    disciplines: ["Sports storytelling"],
    role: "Videographer",
    year: "2025",
    summary: "Videography on site at the Pro Bowl, focused on capturing the emotion in the crowd.",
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
