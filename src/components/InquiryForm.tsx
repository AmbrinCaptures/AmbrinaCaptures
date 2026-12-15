"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  budgets,
  deliverableOptions,
  discoveryOptions,
  fieldErrors,
  inquirySchema,
  projectTypeLinks,
  projectTypes,
  type InquiryErrors,
} from "@/lib/inquiry";
import { site } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed"; message: string; mailto: string };

const labels: Record<string, string> = {
  name: "Name",
  organization: "Team, school or brand",
  email: "Email",
  projectType: "Project type",
  description: "Project description",
  dates: "Dates",
  budget: "Budget range",
  deliverables: "Deliverables",
  location: "Location",
  discovery: "How you found AmbrinaCaptures",
};

function readForm(form: HTMLFormElement, startedAt: number) {
  const fd = new FormData(form);
  const s = (k: string) => String(fd.get(k) ?? "");
  return {
    name: s("name"),
    organization: s("organization"),
    email: s("email"),
    projectType: s("projectType"),
    description: s("description"),
    dates: s("dates"),
    budget: s("budget"),
    deliverables: fd.getAll("deliverables").map(String),
    deliverableNotes: s("deliverableNotes"),
    location: s("location"),
    discovery: s("discovery"),
    website: s("website"),
    startedAt,
  };
}

/** Builds a pre-filled email so a failed send never loses what someone wrote. */
function mailtoFor(data: ReturnType<typeof readForm>) {
  const body = [
    `Name: ${data.name}`,
    `Team, school or brand: ${data.organization || "None given"}`,
    `Email: ${data.email}`,
    `Project type: ${data.projectType}`,
    `Dates: ${data.dates}`,
    `Budget: ${data.budget}`,
    `Deliverables: ${data.deliverables.join(", ")} ${data.deliverableNotes}`,
    `Location: ${data.location}`,
    `Found via: ${data.discovery}`,
    "",
    data.description,
  ].join("\n");
  const subject = `Project inquiry: ${data.organization || data.name}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function InquiryForm() {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Links like /contact?type=family arrive with the project type chosen.
    const pick = projectTypeLinks[new URLSearchParams(window.location.search).get("type") ?? ""];
    if (pick && typeRef.current) typeRef.current.value = pick;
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
          I read every inquiry personally and will reply with next steps. If your project is time sensitive, you can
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
    <form noValidate onSubmit={onSubmit} aria-describedby="form-note" className="space-y-10">
      <p id="form-note" className="text-sm text-mute">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div ref={summaryRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {errorKeys.length > 0 && (
          <div className="border border-[#ff6b5f] p-5">
            <h2 className="font-medium">Please fix {errorKeys.length === 1 ? "1 field" : `${errorKeys.length} fields`}:</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {errorKeys.map((k) => (
                <li key={k}>
                  <a className="underline underline-offset-4" href={`#${k === "deliverables" ? "deliverables-0" : k}`}>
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

      <fieldset className="grid gap-6 md:grid-cols-2">
        <legend className="meta mb-6">About you</legend>
        <div>
          <label htmlFor="name" className="field-label">Name *</label>
          <input id="name" name="name" autoComplete="name" required className="field" aria-invalid={!!errors.name} aria-describedby={describe("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="organization" className="field-label">Team, school or brand</label>
          <input id="organization" name="organization" autoComplete="organization" className="field" aria-invalid={!!errors.organization} aria-describedby={describe("organization", "organization-hint")} />
          <p id="organization-hint" className="mt-2 text-sm text-mute">Optional. Leave blank for family, headshot and portrait sessions.</p>
          {err("organization")}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="email" className="field-label">Email *</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" aria-invalid={!!errors.email} aria-describedby={describe("email")} />
          {err("email")}
        </div>
      </fieldset>

      <fieldset className="grid gap-6 md:grid-cols-2">
        <legend className="meta mb-6">The project</legend>
        <div>
          <label htmlFor="projectType" className="field-label">Project type *</label>
          <select ref={typeRef} id="projectType" name="projectType" required defaultValue="" className="field" aria-invalid={!!errors.projectType} aria-describedby={describe("projectType")}>
            <option value="" disabled>Choose one</option>
            {projectTypes.map((p) => <option key={p}>{p}</option>)}
          </select>
          {err("projectType")}
        </div>
        <div>
          <label htmlFor="budget" className="field-label">Budget range *</label>
          <select id="budget" name="budget" required defaultValue="" className="field" aria-invalid={!!errors.budget} aria-describedby={describe("budget")}>
            <option value="" disabled>Choose one</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
          {err("budget")}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="description" className="field-label">Project description *</label>
          <textarea id="description" name="description" rows={6} required className="field" aria-invalid={!!errors.description} aria-describedby={describe("description", "description-hint")} />
          <p id="description-hint" className="mt-2 text-sm text-mute">What is happening, who it is for, and what the work needs to do.</p>
          {err("description")}
        </div>
        <div>
          <label htmlFor="dates" className="field-label">Dates or timeline</label>
          <input id="dates" name="dates" className="field" placeholder="e.g. March 2027, or a season" aria-invalid={!!errors.dates} aria-describedby={describe("dates")} />
          {err("dates")}
        </div>
        <div>
          <label htmlFor="location" className="field-label">Location *</label>
          <input id="location" name="location" required className="field" placeholder="City, state, or Remote" aria-invalid={!!errors.location} aria-describedby={describe("location")} />
          {err("location")}
        </div>
      </fieldset>

      <fieldset aria-describedby={errors.deliverables ? "deliverables-error" : undefined}>
        <legend className="field-label">Deliverables</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {deliverableOptions.map((d, i) => (
            <label key={d} className="flex cursor-pointer items-center gap-3 border border-line px-4 py-3 has-[:checked]:border-ivory">
              <input id={`deliverables-${i}`} type="checkbox" name="deliverables" value={d} className="h-4 w-4 accent-[#f2efe8]" />
              <span>{d}</span>
            </label>
          ))}
        </div>
        {err("deliverables")}
        <label htmlFor="deliverableNotes" className="field-label mt-6 block">Anything specific? (formats, quantities, platforms)</label>
        <input id="deliverableNotes" name="deliverableNotes" className="field" />
      </fieldset>

      <div>
        <label htmlFor="discovery" className="field-label">How did you find AmbrinaCaptures? *</label>
        <select id="discovery" name="discovery" required defaultValue="" className="field md:max-w-md" aria-invalid={!!errors.discovery} aria-describedby={describe("discovery")}>
          <option value="" disabled>Choose one</option>
          {discoveryOptions.map((d) => <option key={d}>{d}</option>)}
        </select>
        {err("discovery")}
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-line pt-8">
        <button type="submit" className="btn btn-solid" disabled={status.kind === "sending"} aria-disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send inquiry"} <span className="arrow" aria-hidden="true">→</span>
        </button>
        <p className="text-sm text-mute">
          Your details are used only to reply to this inquiry. <a href="/privacy" className="underline underline-offset-4">Privacy policy</a>
        </p>
      </div>
    </form>
  );
}
