"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import {
  deliverableOptions,
  discoveryOptions,
  fieldErrors,
  groupSizes,
  inquirySchema,
  isPhotoType,
  locationCounts,
  photoBudgets,
  photoTypes,
  projectTypeLinks,
  sessionLengths,
  videoBudgets,
  videoTypes,
  type InquiryErrors,
} from "@/lib/inquiry";
import { site } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed"; message: string; mailto: string };

const labels: Record<string, string> = {
  projectType: "What you're booking",
  budget: "Budget range",
  description: "Details",
  name: "Name",
  email: "Email",
  phone: "Phone",
  organization: "Team, school or brand",
  dates: "Date",
  location: "Location",
};

/** Where each error in the summary jumps to. */
const anchors: Record<string, string> = { projectType: "projectType-0", budget: "budget-0" };

function readForm(form: HTMLFormElement, startedAt: number) {
  const fd = new FormData(form);
  const s = (k: string) => String(fd.get(k) ?? "");
  return {
    projectType: s("projectType"),
    sessionLength: s("sessionLength"),
    locations: s("locations"),
    groupSize: s("groupSize"),
    budget: s("budget"),
    description: s("description"),
    dates: s("dates"),
    location: s("location"),
    organization: s("organization"),
    deliverables: fd.getAll("deliverables").map(String),
    deliverableNotes: s("deliverableNotes"),
    name: s("name"),
    email: s("email"),
    phone: s("phone"),
    discovery: s("discovery"),
    website: s("website"),
    startedAt,
  };
}

/** Builds a pre-filled email so a failed send never loses what someone wrote. */
function mailtoFor(d: ReturnType<typeof readForm>) {
  const line = (label: string, v: string) => (v ? `${label}: ${v}` : "");
  const body = [
    line("Booking", d.projectType),
    line("Session length", d.sessionLength),
    line("Locations", d.locations),
    line("Group size", d.groupSize),
    line("Budget", d.budget),
    line("Date", d.dates),
    line("Location", d.location),
    line("Team, school or brand", d.organization),
    line("Deliverables", [d.deliverables.join(", "), d.deliverableNotes].filter(Boolean).join(". ")),
    line("Name", d.name),
    line("Email", d.email),
    line("Phone", d.phone),
    line("Found via", d.discovery),
    "",
    d.description,
  ]
    .filter((l, i, all) => l !== "" || i === all.length - 2)
    .join("\n");
  const subject = `Booking inquiry: ${d.name || "new client"}${d.projectType ? ` (${d.projectType})` : ""}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Reads ?type= once in the browser; the server render has no query, so it starts empty. */
const noSubscribe = () => () => {};
function useLinkedType() {
  const query = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  return projectTypeLinks[new URLSearchParams(query).get("type") ?? ""] ?? "";
}

/** A row of large tappable options that behave as radio buttons. */
function Choices({
  name,
  options,
  value,
  onChange,
  describedBy,
  columns = "sm:grid-cols-2",
}: {
  name: string;
  options: readonly string[];
  value?: string;
  onChange?: (v: string) => void;
  describedBy?: string;
  columns?: string;
}) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      {options.map((o, i) => (
        <label key={o} className="choice">
          <input
            id={`${name}-${i}`}
            type="radio"
            name={name}
            value={o}
            {...(onChange ? { checked: value === o, onChange: () => onChange(o) } : {})}
            aria-describedby={describedBy}
            className="h-4 w-4 shrink-0 accent-[#f2efe8]"
          />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="space-y-6 border-t border-line pt-8">
      <legend className="float-left w-full">
        <span className="meta mb-2 block">Step {n}</span>
        <span className="display-sm block">{title}</span>
      </legend>
      {hint ? <p className="clear-both text-sm text-mute">{hint}</p> : null}
      <div className="clear-both space-y-6">{children}</div>
    </fieldset>
  );
}

export function InquiryForm() {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const linked = useLinkedType();
  const [picked, setPicked] = useState("");
  const type = picked || linked;
  const photo = isPhotoType(type);
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind === "sent") doneRef.current?.focus();
    if (status.kind === "failed") summaryRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = readForm(form, startedAt.current || Date.now());
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setStatus({ kind: "idle" });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: InquiryErrors; message?: string };
      if (res.ok && body.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      if (body.errors) {
        setErrors(body.errors);
        setStatus({ kind: "idle" });
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus({
        kind: "failed",
        message: body.message ?? `Your inquiry could not be sent. Please email ${site.email} directly.`,
        mailto: mailtoFor(data),
      });
    } catch {
      setStatus({
        kind: "failed",
        message: `Your inquiry could not be sent. Please check your connection or email ${site.email} directly.`,
        mailto: mailtoFor(data),
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border-t border-line pt-10 outline-none">
        <p className="meta rec mb-5">Inquiry received</p>
        <h2 className="display-md">Thank you. I&apos;ll be in touch.</h2>
        <p className="mt-6 max-w-lg text-ivory/85">
          I read every request personally and will reply with next steps. A confirmation is on its way to your inbox with what happens next. If your project is time sensitive, you can
          also email <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    );
  }

  const errorKeys = Object.keys(errors).filter((k) => k in labels) as (keyof InquiryErrors)[];
  const describe = (k: keyof InquiryErrors, hint?: string) =>
    [hint, errors[k] ? `${k}-error` : undefined].filter(Boolean).join(" ") || undefined;
  const err = (k: keyof InquiryErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="field-error">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="form-note" className="space-y-12">
      <p id="form-note" className="text-sm text-mute">
        Takes about two minutes. Only the fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required, and &ldquo;Not sure yet&rdquo; is always a fine answer.
      </p>

      <div ref={summaryRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {errorKeys.length > 0 && (
          <div className="border border-[#ff6b5f] p-5">
            <h2 className="font-medium">Please fix {errorKeys.length === 1 ? "1 field" : `${errorKeys.length} fields`}:</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {errorKeys.map((k) => (
                <li key={k}>
                  <a className="underline underline-offset-4" href={`#${anchors[k] ?? k}`}>
                    {labels[k]}: {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {status.kind === "failed" && (
          <div className="border border-line bg-surface p-5" role="alert">
            <p>{status.message}</p>
            <a className="btn btn-line mt-4" href={status.mailto}>
              Send these details by email <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Step n={1} title="What would you like to book? *">
        <fieldset aria-describedby={describe("projectType")}>
          <legend className="field-label">Photo sessions</legend>
          <div className="mt-3">
            <Choices name="projectType" options={photoTypes} value={type} onChange={setPicked} columns="sm:grid-cols-3" />
          </div>
        </fieldset>
        <fieldset aria-describedby={describe("projectType")}>
          <legend className="field-label">Video, sports and editing</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {videoTypes.map((o, i) => (
              <label key={o} className="choice">
                <input
                  id={`projectType-${photoTypes.length + i}`}
                  type="radio"
                  name="projectType"
                  value={o}
                  checked={type === o}
                  onChange={() => setPicked(o)}
                  className="h-4 w-4 shrink-0 accent-[#f2efe8]"
                />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {err("projectType")}
      </Step>

      {photo ? (
        <Step n={2} title="Your session" hint="Rough answers are fine. I'll help you plan the rest.">
          <fieldset>
            <legend className="field-label">How long?</legend>
            <div className="mt-3">
              <Choices name="sessionLength" options={sessionLengths} />
            </div>
          </fieldset>
          <fieldset>
            <legend className="field-label">How many locations?</legend>
            <div className="mt-3">
              <Choices name="locations" options={locationCounts} columns="grid-cols-2 sm:grid-cols-4" />
            </div>
          </fieldset>
          <fieldset>
            <legend className="field-label">How many people in the photos?</legend>
            <div className="mt-3">
              <Choices name="groupSize" options={groupSizes} columns="grid-cols-2 sm:grid-cols-4" />
            </div>
          </fieldset>
        </Step>
      ) : (
        <Step n={2} title="The project" hint={type ? undefined : "Pick what you're booking above and this step adjusts to fit."}>
          <div>
            <label htmlFor="organization" className="field-label">Team, school or brand</label>
            <input id="organization" name="organization" autoComplete="organization" className="field" aria-describedby={describe("organization", "organization-hint")} />
            <p id="organization-hint" className="mt-2 text-sm text-mute">Optional. Leave blank if it&apos;s just for you.</p>
            {err("organization")}
          </div>
          <fieldset>
            <legend className="field-label">What do you need? (choose any)</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {deliverableOptions.map((d, i) => (
                <label key={d} className="choice">
                  <input id={`deliverables-${i}`} type="checkbox" name="deliverables" value={d} className="h-4 w-4 shrink-0 accent-[#f2efe8]" />
                  <span>{d}</span>
                </label>
              ))}
            </div>
            <label htmlFor="deliverableNotes" className="field-label mt-6 block">Anything specific? (formats, how many edits, platforms)</label>
            <input id="deliverableNotes" name="deliverableNotes" className="field" />
          </fieldset>
        </Step>
      )}

      <Step n={3} title="Budget and details">
        <fieldset aria-describedby={describe("budget", "budget-hint")}>
          <legend className="field-label">Budget range *</legend>
          <p id="budget-hint" className="mt-1 text-sm text-mute">
            {photo
              ? "Every budget is welcome, from a quick mini session to a full day."
              : "This helps me suggest the right scope. Every project is quoted individually."}
          </p>
          <div className="mt-3">
            <Choices
              key={photo ? "photo" : "video"}
              name="budget"
              options={photo ? photoBudgets : videoBudgets}
              columns="grid-cols-2 sm:grid-cols-3"
            />
          </div>
          {err("budget")}
        </fieldset>
        <div>
          <label htmlFor="description" className="field-label">{photo ? "Tell me about the session *" : "Tell me about the project *"}</label>
          <textarea id="description" name="description" rows={5} required className="field" aria-invalid={!!errors.description} aria-describedby={describe("description", "description-hint")} />
          <p id="description-hint" className="mt-2 text-sm text-mute">
            {photo
              ? "The occasion, who will be there, and any looks or places you love."
              : "What is happening, who it is for, and what the video needs to do."}
          </p>
          {err("description")}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="dates" className="field-label">{photo ? "Preferred date" : "Dates or timeline"}</label>
            <input id="dates" name="dates" className="field" placeholder={photo ? "e.g. a Saturday in March" : "e.g. March 2027, or a season"} aria-describedby={describe("dates")} />
            {err("dates")}
          </div>
          <div>
            <label htmlFor="location" className="field-label">{photo ? "Where?" : "Location"}</label>
            <input id="location" name="location" className="field" placeholder={photo ? "A city, park or spot, or Help me choose" : "City and venue, or Remote"} aria-describedby={describe("location")} />
            {err("location")}
          </div>
        </div>
      </Step>

      <Step n={4} title="How can I reach you?">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label">Name *</label>
            <input id="name" name="name" autoComplete="name" required className="field" aria-invalid={!!errors.name} aria-describedby={describe("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email *</label>
            <input id="email" name="email" type="email" autoComplete="email" required className="field" aria-invalid={!!errors.email} aria-describedby={describe("email")} />
            {err("email")}
          </div>
          <div>
            <label htmlFor="phone" className="field-label">Phone</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" aria-describedby={describe("phone", "phone-hint")} />
            <p id="phone-hint" className="mt-2 text-sm text-mute">Optional, if you&apos;d rather text.</p>
            {err("phone")}
          </div>
          <div>
            <label htmlFor="discovery" className="field-label">How did you find me?</label>
            <select id="discovery" name="discovery" defaultValue="" className="field">
              <option value="">Choose one (optional)</option>
              {discoveryOptions.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </Step>

      <div className="flex flex-wrap items-center gap-6 border-t border-line pt-8">
        <button type="submit" className="btn btn-solid" disabled={status.kind === "sending"} aria-disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send booking request"} <span className="arrow" aria-hidden="true">→</span>
        </button>
        <p className="text-sm text-mute">
          Your details are used only to reply to you. <a href="/privacy" className="underline underline-offset-4">Privacy policy</a>
        </p>
      </div>
    </form>
  );
}
