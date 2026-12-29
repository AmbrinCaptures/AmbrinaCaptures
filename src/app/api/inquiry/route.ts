import { inquirySchema, fieldErrors, isPhotoType, pathInfo, type Inquiry } from "@/lib/inquiry";
import { site } from "@/content/site";

/**
 * Project inquiry endpoint.
 *
 * Sends the inquiry by email through Resend (free tier) when these
 * environment variables are set in Netlify:
 *   RESEND_API_KEY      API key from resend.com
 *   INQUIRY_TO_EMAIL    where inquiries should arrive
 *   INQUIRY_FROM_EMAIL  a sender on a domain verified in Resend,
 *                       e.g. "AmbrinaCaptures <inquiries@ambrinacaptures.com>"
 * A copy also goes to AZ, the private studio app, when AZ_INQUIRY_URL is set
 * (a secret address: keep it in Netlify, never in this repository).
 *
 * The client also gets a short confirmation with what happens next (and, for
 * photo sessions, how to get ready). Without them the endpoint answers 503 and the form tells the visitor to
 * email directly. It never pretends a message was sent.
 */

const MIN_FILL_MS = 3000; // faster than this is almost certainly a bot
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best-effort rate limit. On serverless hosting each instance keeps its own
// memory, so this slows down abuse rather than guaranteeing a hard cap.
const hits = new Map<string, number[]>();
function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

function emailBody(d: Inquiry) {
  const project = d.path === "project";
  const rows: [string, string][] = [
    ["Inquiry", pathInfo[d.path].title],
    ["Booking", d.projectType],
    ["Session length", d.sessionLength],
    ["Locations", d.locations],
    ["Group size", d.groupSize],
    ["Budget", d.budget],
    [project ? "Timeline" : "Date", d.dates],
    ["Location", d.location],
    ["Company, team or organization", d.organization],
    ["Deliverables", d.deliverables.join(", ")],
    ["Deliverable notes", d.deliverableNotes],
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Found via", d.discovery],
  ];
  return [
    `New ${project ? "project inquiry" : "session booking"} from ${d.name}`,
    "",
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    project ? "Project objectives:" : "Details:",
    d.description,
  ].join("\n");
}

/**
 * The confirmation the client receives. Fixed text only: nothing typed into
 * the form is repeated, so the form can't be used to send someone else a message.
 */
function confirmationBody(photo: boolean, project: boolean) {
  const prep = photo
    ? [
        "",
        "Getting ready for your session",
        "- What to wear: solid colors and soft neutrals photograph best. Coordinate rather than match, and skip big logos and busy patterns.",
        "- Light: in Phoenix the softest light is just after sunrise and in the hour before sunset. Midday sun is harsh and summer afternoons are hot, so early or late sessions usually look and feel best.",
        "- Bring water, and a second outfit if you'd like a different look between locations.",
        "- Relax. You don't need to know how to pose. I'll guide you the whole way.",
      ]
    : [];
  return [
    "Hi,",
    "",
    project
      ? "Thank you for your project inquiry. I read every one personally and will reply with questions, ideas and next steps."
      : "Thank you for your booking request. I read every one personally and will reply with ideas, a plan and a quote.",
    "",
    "What happens next",
    "1. I review your request and reply by email.",
    project
      ? "2. I send a proposal with the scope, deliverables, schedule and quote, and adjust it with you until it fits."
      : "2. I confirm the plan, the date and the quote with you.",
    project ? "3. Production." : "3. The shoot.",
    project
      ? "4. Editing and delivery, with review rounds and files ready for every channel."
      : "4. Your photos or film, edited with care and delivered ready to share.",
    ...prep,
    "",
    "If anything changes or you have a question, just reply to this email.",
    "",
    site.founder,
    `${site.name} · ${site.city}, ${site.region}`,
    site.url.replace(/^https?:\/\//, ""),
  ].join("\n");
}

/**
 * Adds the inquiry to AZ as a lead and a reply task. A problem here never
 * changes what the visitor sees: the email is still the real delivery.
 */
async function copyToAz(d: Inquiry) {
  const url = process.env.AZ_INQUIRY_URL;
  if (!url) return;
  const fields = {
    name: d.name,
    email: d.email,
    phone: d.phone,
    inquiry: pathInfo[d.path].title,
    booking: d.projectType,
    "session length": d.sessionLength,
    locations: d.locations,
    "group size": d.groupSize,
    budget: d.budget,
    dates: d.dates,
    location: d.location,
    organization: d.organization,
    deliverables: d.deliverables.join(", "),
    "deliverable notes": d.deliverableNotes,
    "found via": d.discovery,
    details: d.description,
  };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`AZ responded ${res.status}`);
  } catch (err) {
    console.error("Inquiry copy to AZ failed", err);
  }
}

export async function POST(request: Request) {
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (rateLimited(ip, now)) {
    return json({ ok: false, error: "rate_limited", message: "Too many inquiries from this connection. Please try again later." }, 429);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "bad_request", message: "The form could not be read. Please try again." }, 400);
  }

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    // A filled honeypot shows up here as a "website" error: answer vaguely.
    const errors = fieldErrors(parsed.error);
    if (errors.website) return json({ ok: false, error: "rejected", message: "This inquiry could not be accepted." }, 400);
    return json({ ok: false, error: "invalid", errors, message: "Please check the highlighted fields." }, 422);
  }

  const data = parsed.data;
  if (now - data.startedAt < MIN_FILL_MS) {
    return json({ ok: false, error: "rejected", message: "This inquiry could not be accepted. Please try again." }, 400);
  }

  // Before the email, so AZ still has the lead if sending fails.
  await copyToAz(data);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!key || !to || !from) {
    return json(
      {
        ok: false,
        error: "not_configured",
        message: `Online inquiries aren't switched on yet. Please email ${site.email} and include the details below.`,
      },
      503,
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `${data.path === "project" ? "Project inquiry" : "Session booking"}: ${data.organization || data.name} (${data.projectType})`,
        text: emailBody(data),
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (err) {
    console.error("Inquiry email failed", err);
    return json(
      { ok: false, error: "send_failed", message: `Your inquiry could not be sent. Please email ${site.email} directly.` },
      502,
    );
  }

  // The confirmation is a courtesy: if it fails, the request itself has still reached Ambrina.
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [data.email],
        reply_to: to,
        subject: `Thanks for reaching out to ${site.name}`,
        text: confirmationBody(isPhotoType(data.projectType), data.path === "project"),
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (err) {
    console.error("Confirmation email failed", err);
  }

  return json({ ok: true });
}
