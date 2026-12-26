import { z } from "zod";

/** Shared between the inquiry form (client) and /api/inquiry (server). */

/**
 * Two ways in:
 * - "project": commercial clients, sports organizations and creative partnerships.
 * - "session": families, individual athletes and portrait clients.
 */
export const paths = ["project", "session"] as const;
export type Path = (typeof paths)[number];
export const pathInfo: Record<Path, { title: string; text: string }> = {
  project: {
    title: "Start a project",
    text: "For brands, teams, schools, events and creative partnerships.",
  },
  session: {
    title: "Book a session",
    text: "For families, individual athletes, headshots and portraits.",
  },
};

/** Photo sessions get their own questions (length, locations, group size). */
export const photoTypes = ["Family photos", "Headshots", "Portraits", "Personal branding photos"] as const;

/** Everything on the session path: photo sessions plus a highlight mixtape for an individual athlete. */
export const sessionTypes = [...photoTypes, "Athlete highlight mixtape"] as const;

/** Project types, grouped the way the Capabilities page groups the work. */
export const projectGroups = [
  {
    title: "Sports & Athletics",
    types: ["Athlete feature or documentary", "Team campaign or season film", "Game or event coverage"],
  },
  { title: "Commercial & Brand", types: ["Brand film or promotional video", "Recurring content production"] },
  { title: "Post-Production", types: ["Editing, short-form or overflow editing"] },
  { title: "Something bigger", types: ["Ongoing creative partnership", "Something else"] },
] as const;

export const projectOnlyTypes = [
  "Athlete feature or documentary",
  "Team campaign or season film",
  "Game or event coverage",
  "Brand film or promotional video",
  "Recurring content production",
  "Editing, short-form or overflow editing",
  "Ongoing creative partnership",
  "Something else",
] as const;

export const projectTypes = [...sessionTypes, ...projectOnlyTypes] as const;
export type ProjectType = (typeof projectTypes)[number];
export const isPhotoType = (t: string | null | undefined) => (photoTypes as readonly string[]).includes(t ?? "");
export const pathOf = (t: string | null | undefined): Path | "" =>
  (sessionTypes as readonly string[]).includes(t ?? "")
    ? "session"
    : (projectOnlyTypes as readonly string[]).includes(t ?? "")
      ? "project"
      : "";

/** Short names for links that pre-fill the project type, as in /contact?type=family. */
export const projectTypeLinks: Record<string, ProjectType> = {
  mixtape: "Athlete highlight mixtape",
  brand: "Brand film or promotional video",
  family: "Family photos",
  headshots: "Headshots",
  portraits: "Portraits",
  event: "Game or event coverage",
  team: "Team campaign or season film",
};

export const sessionLengths = [
  "Mini session (about 30 minutes)",
  "Standard session (about 1 hour)",
  "Extended session (2 hours or more)",
  "Not sure yet",
] as const;

export const locationCounts = ["1 location", "2 locations", "3 or more", "Help me choose"] as const;

export const groupSizes = ["Just me", "2 to 4 people", "5 to 8 people", "9 or more"] as const;

/** Budget ranges, not prices: they help me suggest the right session or scope. */
export const sessionBudgets = ["Under $150", "$150–$300", "$300–$500", "$500–$1,000", "$1,000+", "Not sure yet"] as const;

export const projectBudgets = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000+",
  "Ongoing partnership or retainer",
  "Not sure yet",
] as const;

const budgets = [
  "Under $150",
  "$150–$300",
  "$300–$500",
  "Under $500",
  "$500–$1,000",
  "$1,000+",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000+",
  "Ongoing partnership or retainer",
  "Not sure yet",
] as const;

export const deliverableOptions = [
  "Brand or campaign film",
  "Athlete or team feature",
  "Event or game coverage",
  "Short-form and social edits",
  "Recurring monthly or seasonal content",
  "Photography",
  "Editing of existing footage",
  "Not sure yet",
] as const;

export const discoveryOptions = [
  "Instagram",
  "Referral",
  "Search engine",
  "At an event",
  "Saw the work elsewhere",
  "Other",
] as const;

const trimmed = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`);
/** A choice that may be left blank. */
const optionalChoice = <T extends readonly [string, ...string[]]>(values: T) =>
  z.union([z.enum(values), z.literal("")]).optional().default("");

export const inquirySchema = z.object({
  path: z.enum(paths, { message: "Please choose Start a project or Book a session." }),
  projectType: z.enum(projectTypes, { message: "Please choose what you'd like to book." }),
  sessionLength: optionalChoice(sessionLengths),
  locations: optionalChoice(locationCounts),
  groupSize: optionalChoice(groupSizes),
  budget: z.enum(budgets, { message: "Please choose a budget range, or Not sure yet." }),
  description: trimmed(4000).min(10, "Please add a sentence or two about what you have in mind."),
  dates: trimmed(200).optional().default(""),
  location: trimmed(200).optional().default(""),
  organization: trimmed(160).optional().default(""),
  deliverables: z.array(z.enum(deliverableOptions)).max(deliverableOptions.length).default([]),
  deliverableNotes: trimmed(1000).optional().default(""),
  name: trimmed(120).min(2, "Please enter your name."),
  email: z.string().trim().max(200).email("Please enter a valid email address."),
  phone: trimmed(40).optional().default(""),
  discovery: optionalChoice(discoveryOptions),
  // Spam protection: a hidden field people never fill, and the time the form was opened.
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().int().positive(),
}).refine((d) => pathOf(d.projectType) === d.path, {
  path: ["projectType"],
  message: "Please choose one of the options for this kind of booking.",
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

export function fieldErrors(error: z.ZodError): InquiryErrors {
  const out: InquiryErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof Inquiry | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
