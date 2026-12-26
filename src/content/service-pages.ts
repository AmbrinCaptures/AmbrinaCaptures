import { clip, type MediaAsset } from "./media";

/**
 * One page per thing people search for, at /services/<slug>.
 *
 * Rules that keep these pages worth reading:
 * - Add a page only when there is real work to show for it. Never copy a page
 *   and swap the city or the sport.
 * - Every line has to be true today. No prices, turnaround promises or results
 *   that aren't confirmed.
 * - `type` is a key of projectTypeLinks in src/lib/inquiry.ts, so the contact
 *   form opens with that project type chosen.
 */
export type ServicePage = {
  slug: string;
  /** Short name for links and the breadcrumb. */
  name: string;
  /** Google title (without the brand) and description. */
  title: string;
  description: string;
  /** Headline: the last part is set in the serif. */
  headline: [string, string];
  intro: string;
  media: MediaAsset;
  mediaNote: string;
  gets: { t: string; d: string }[];
  proof: { title: string; text: string; slugs: string[] };
  questions: { q: string; a: string }[];
  cta: string;
  type: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "tournament-videographer-phoenix",
    name: "Tournament and event video",
    title: "Tournament Videographer in Phoenix, AZ",
    description:
      "Tournament and showcase video in Phoenix from the lead videographer at Section 7 2026 and HoopHall West 2026. Highlights, daily recaps and photos.",
    headline: ["Tournament video", "while it still matters."],
    intro:
      "Your event is loudest the day it happens. I film the games, the benches and the crowd, then cut it into highlights and recaps people share while they're still talking about it.",
    media: clip("section7-hero-loop", "Players running the floor during a Section 7 showcase game", 1600, 900),
    mediaNote: "Section 7, filmed and edited by me",
    gets: [
      { t: "Highlights", d: "Short vertical clips of the plays people came to see, ready for your event's page." },
      { t: "Daily recaps", d: "One film for each day. The games, the benches, the crowd and the moments in between." },
      { t: "Sponsor content", d: "Footage of your partners doing something real at the event, not only a logo at the end." },
      { t: "Photos", d: "Action and emotion you can use for recaps, posters and next year's sign-ups." },
    ],
    proof: {
      title: "I've done this in the big gyms.",
      text: "I went from intern to lead videographer and editor at Section 7. As lead I turned around highlights the same day, while games were still being played. I also led video at HoopHall West.",
      slugs: ["section-7", "hoophall-west", "nike-eybl-girls"],
    },
    questions: [
      {
        q: "Can we get highlights the same day?",
        a: "I've delivered same-day highlights at Section 7. For yours, it depends on how many courts and games there are and how much you want each day. Send me the schedule and I'll tell you what's realistic before you book.",
      },
      {
        q: "Can one videographer cover the whole tournament?",
        a: "One person can't be on every court at once. For a smaller event I plan the day around the games that matter most to you. For several courts at the same time, tell me early so we can talk about a crew.",
      },
      {
        q: "Do you only film basketball?",
        a: "No. Basketball is where I've done the most, but I've filmed all 18 of Grand Canyon University's Division I programs as part of their staff, and I run content for a flag football program.",
      },
      {
        q: "What do you need from us?",
        a: "The dates, the venue, the schedule, how many courts or fields, and where the videos will be posted. If players are under 18, I'll also need to know how your event handles filming permission.",
      },
    ],
    cta: "Tell me about your event",
    type: "event",
  },
  {
    slug: "basketball-mixtapes-phoenix",
    name: "Athlete mixtapes",
    title: "Basketball Mixtapes & Highlight Videos in Phoenix",
    description:
      "Highlight mixtapes for basketball players and athletes in Phoenix, shot and edited by a videographer who made player mixtapes on the Nike EYBL Girls circuit.",
    headline: ["Basketball mixtapes", "that feel like you."],
    intro:
      "Anybody can string dunks together. I want someone to finish yours and know how you play. Your best moments, your energy, cut to music and ready to send.",
    media: clip("mixtape-loop", "A girls' basketball player driving to the basket in a highlight edit", 540, 960),
    mediaNote: "A player mixtape, shot and edited by me",
    gets: [
      { t: "Your game, filmed", d: "I come to a game or a workout and film you, not only the ball." },
      { t: "One mixtape", d: "Your best plays and the reactions around them, cut to music." },
      { t: "Made for your phone", d: "Vertical, so it fills the screen when you post it or send it." },
    ],
    proof: {
      title: "I made these on the EYBL circuit.",
      text: "Player mixtapes were my focus on the Nike EYBL Girls circuit in 2025 and 2026. One thing it taught me: don't try to predict the move, or you miss the moment.",
      slugs: ["nike-eybl-girls", "hoophall-west", "section-7"],
    },
    questions: [
      {
        q: "Can you use footage we already have?",
        a: "Often, yes. Send me a few clips first. If they're steady and clear enough to use I'll tell you, and if they're not I'll tell you that too.",
      },
      {
        q: "Is a mixtape the same as recruiting film?",
        a: "No. A mixtape shows how you play and gets people to watch. Coaches may also ask for full games or longer clips by skill. Ask the coaches you're talking to what they want to see, and I'll plan around it.",
      },
      {
        q: "Do you film players under 18?",
        a: "Yes, with a parent's okay. If it's at a school or an event, we'll also need permission to film there.",
      },
      {
        q: "Do you film other sports?",
        a: "Yes. I've filmed flag football since 2022, plus volleyball, swim and dive, and more. Tell me your sport and when you play next.",
      },
    ],
    cta: "Book a mixtape",
    type: "mixtape",
  },
  {
    slug: "flag-football-videographer-phoenix",
    name: "Flag football and team seasons",
    title: "Flag Football Videographer in Phoenix, AZ",
    description:
      "Flag football hype videos, game recaps and season photos in Phoenix, from the videographer behind Mountain Ridge Flag Football since 2022.",
    headline: ["Flag football,", "filmed like it matters."],
    intro:
      "I've filmed Mountain Ridge Flag Football since 2022. Hype videos, game recaps and photos, season after season. Your team worked for this. It should look like it.",
    media: clip("ridge-hero-loop", "Mountain Ridge flag football players at sunset on a hilltop above Phoenix, then game action under the lights", 1600, 900),
    mediaNote: "Mountain Ridge Flag Football, 2026 season",
    gets: [
      { t: "A season hype video", d: "Player portraits, game action and the whole team, made to open your season." },
      { t: "Game recaps", d: "The touchdowns, the sideline and the crowd, cut for your team's page." },
      { t: "Pregame and game photos", d: "Photos for players, parents, posters and senior night." },
      { t: "Camp promotion", d: "Videos that show the next group of girls what they'd be joining." },
    ],
    proof: {
      title: "Four years with one program.",
      text: "Mountain Ridge hired me directly, and I'm still their content manager, director and editor. When you stay with a team that long you know who to watch before the snap.",
      slugs: ["mountain-ridge-flag-football", "section-7", "nike-eybl-girls"],
    },
    questions: [
      {
        q: "Can we book one game instead of a season?",
        a: "Yes. One game, one hype video or the whole season. A full season gives you a better story, but one game is a good way to see if we work well together.",
      },
      {
        q: "When should we book the hype video?",
        a: "Before the season starts, if you can. Portraits work best at sunset, and I'd like to have your uniforms ready and a practice or game to film as well.",
      },
      {
        q: "Do you work with teams in other sports?",
        a: "Yes. I also film basketball and other high school and college sports. The plan is the same: learn the team, cover the season, show what it felt like.",
      },
      {
        q: "Who can use the videos and photos?",
        a: "We agree on that before I film, so the program, players and parents all know what they can share.",
      },
    ],
    cta: "Tell me about your team",
    type: "team",
  },
  {
    slug: "brand-video-phoenix",
    name: "Brand and social video",
    title: "Brand & Social Media Videographer in Phoenix, AZ",
    description:
      "Short brand films and social video for Phoenix businesses, from a sports filmmaker who made sponsor content on the Nike EYBL Girls circuit.",
    headline: ["Brand video", "with a pulse."],
    intro:
      "I learned to film where nothing happens twice. I bring that to brands. Real people using the real thing, cut short enough that they finish it.",
    media: {
      kind: "video",
      src: "/media/video/wilson-film.mp4",
      poster: "/media/video/wilson-film.jpg",
      alt: "Vertical film of high school players with the Wilson game ball at HoopHall West",
      width: 720,
      height: 1280,
    },
    mediaNote: "Wilson game ball film from HoopHall West. Press play, sound on.",
    gets: [
      { t: "One short film", d: "What you do and who it's for, without a script that sounds like an ad." },
      { t: "Social clips", d: "Vertical cuts from the same shoot, so one morning gives you more than one post." },
      { t: "Photos", d: "Stills of your people, your space and your product, from the same day if we plan for it." },
      { t: "Monthly content", d: "If you'd rather not think about it again, I can come back every month." },
    ],
    proof: {
      title: "Product, in the middle of the action.",
      text: "At HoopHall West I made a film around the Wilson game ball: the grip, the handle, the net. On the EYBL circuit I made content for the Dick's Sporting Goods sponsorship. Both were made at the event, with real players.",
      slugs: ["hoophall-west", "nike-eybl-girls", "mountain-ridge-flag-football"],
    },
    questions: [
      {
        q: "We're a small business. Is this for us?",
        a: "Yes. Tell me what you want people to do after they watch, and choose a budget range on the form. I'll tell you honestly what fits it.",
      },
      {
        q: "Do we need a script or actors?",
        a: "Usually not. I'd rather film your real people doing the real work and ask good questions while they do it.",
      },
      {
        q: "Is it only for sports brands?",
        a: "No. Sports is where I come from, but the same eye works for a gym, a restaurant, a shop or a service business.",
      },
      {
        q: "Do you use AI to edit?",
        a: "Every cut on the timeline is mine. I use tools to sort and find footage faster, so more of the time goes into the edit.",
      },
    ],
    cta: "Plan a video",
    type: "brand",
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);

/** The service pages that show a given project as proof, for links back from a case study. */
export const servicesForProject = (slug: string) => servicePages.filter((s) => s.proof.slugs[0] === slug || s.proof.slugs[1] === slug);
