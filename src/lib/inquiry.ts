import { z } from "zod";

/** Shared between the inquiry form (client) and /api/inquiry (server). */

export const projectTypes = [
  "Athlete highlight mixtape",
  "Brand or team video",
  "Sports or documentary production",
  "Game or event coverage",
  "Post-production and editing",
  "Family photos",
  "Headshots",
  "Portraits",
  "Ongoing creative partnership",
  "Something else",
] as const;

/** Short names for links that pre-fill the project type, as in /contact?type=family. */
export const projectTypeLinks: Record<string, (typeof projectTypes)[number]> = {
  mixtape: "Athlete highlight mixtape",
  brand: "Brand or team video",
  family: "Family photos",
  headshots: "Headshots",
  portraits: "Portraits",
};

export const budgets = [
  "Under $1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000+",
  "Ongoing partnership / retainer",
  "Budget not yet established",
] as const;

export const deliverableOptions = [
  "Hero film or feature",
  "Short-form and social edits",
  "Event coverage",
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

export const inquirySchema = z.object({
  name: trimmed(120).min(2, "Please enter your full name."),
  organization: trimmed(160).optional().default(""),
  email: z.string().trim().max(200).email("Please enter a valid email address."),
  projectType: z.enum(projectTypes, { message: "Please choose a project type." }),
  description: trimmed(4000).min(20, "Please share a little more about the project (at least 20 characters)."),
  dates: trimmed(200).optional().default(""),
  budget: z.enum(budgets, { message: "Please choose a budget range." }),
  deliverables: z.array(z.enum(deliverableOptions)).max(deliverableOptions.length).default([]),
  deliverableNotes: trimmed(1000).optional().default(""),
  location: trimmed(200).min(2, "Please enter the project location, or Remote."),
  discovery: z.enum(discoveryOptions, { message: "Please choose how you found AmbrinaCaptures." }),
  // Spam protection: a hidden field people never fill, and the time the form was opened.
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().int().positive(),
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
