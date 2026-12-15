/**
 * Site-wide settings and copy.
 * Edit this file to change contact details, navigation, the credibility
 * section and the brand lines. No other code needs to change.
 */

export const site = {
  name: "AmbrinaCaptures",
  founder: "Ambrina Zahara",
  url: "https://ambrinacaptures.com",
  // Public contact address shown on the site and used as the mailto fallback.
  email: "ambrinaphoto@gmail.com",
  instagram: "https://www.instagram.com/ambrinacaptures/",
  instagramHandle: "@ambrinacaptures",
  city: "Phoenix",
  region: "Arizona",
  regionCode: "AZ",
  availability: "Available worldwide",
  // Used in the footer. Update each January, or leave as the founding range.
  copyrightStart: 2023,
  description:
    "AmbrinaCaptures is a woman-owned creative production company in Phoenix, Arizona, making sports films, documentaries, brand campaigns, editing and photography for teams, brands and athletes.",
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Brand language. Each line has one intended home on the site. */
export const brandLines = {
  promise: "Preserving how it felt.", // Home hero
  manifesto: "The moment ends. What it meant doesn't.", // Home manifesto
  born: "Born to remember.", // About, founding story
  chosen: "Chosen to capture.", // About, founding story
  lifetime: "Made for the moment. Meaningful for a lifetime.", // Capabilities intro
  close: "Let's make something worth remembering.", // Closing call to action
} as const;

export const philosophyQuote =
  "I don't film only for the person watching today. I film for the person they will become. The work isn't a record of the present. It's a gift to the future.";

/**
 * Credibility section.
 * Keep the three groups separate: employment, internships and event coverage are NOT
 * AmbrinaCaptures clients. Only list organizations in "clients" if they
 * hired AmbrinaCaptures directly. Logos: only add where usage is authorized.
 */
export const credibility = {
  staff: {
    title: "Employment and internships",
    note: "Work done as part of these organizations' own teams. Not AmbrinaCaptures clients.",
    items: [
      { name: "Phoenix Suns", detail: "Videography and editing internship" },
      {
        name: "Grand Canyon University Athletics",
        detail: "Videography and editing across all 18 NCAA Division I programs, including men's basketball, 2025–2026",
      },
    ],
  },
  events: {
    title: "Event coverage",
    note: "National and regional events I filmed on site for the event. Not AmbrinaCaptures clients.",
    items: [
      { name: "Nike EYBL Girls", detail: "Player mixtapes and Dick's Sporting Goods sponsorship content" },
      { name: "Section 7", detail: "Intern in 2024, videographer in 2025, lead videographer and editor in 2026" },
      { name: "HoopHall West", detail: "Lead videographer and editor, January 2026" },
      { name: "Pro Bowl", detail: "Videography focused on crowd emotion, December 2025" },
    ],
  },
  clients: {
    title: "Independent clients",
    note: "Commissioned directly through AmbrinaCaptures.",
    items: [
      { name: "Phoenix College Women's Basketball", detail: "Game recaps and photography" },
      { name: "Mountain Ridge Flag Football", detail: "Content, recaps and camp promotion" },
      { name: "Elijah Knox", detail: "Videography and photography for the WNBA trainer, now a high school coach" },
    ],
  },
  recognition: "Work featured on ESPN and SportsCenter.",
} as const;
