import type { Metadata } from "next";
import Link from "next/link";
import { brandLines } from "@/content/site";
import { servicePages } from "@/content/service-pages";
import { CapabilitiesList } from "@/components/sections/CapabilitiesList";
import { Partnerships } from "@/components/sections/Partnerships";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { LineReveal, Reveal } from "@/components/Reveal";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const seo = {
  title: "Sports Video & Photography Services in Phoenix",
  description:
    "Sports and athlete films, brand video, editing, and family and portrait photography from my woman-owned production company in Phoenix, Arizona.",
  path: "/capabilities",
};

export const metadata: Metadata = pageMetadata(seo);

const process = [
  { t: "Conversation", d: "I learn the goal, the audience and what success looks like for your organization." },
  { t: "Proposal", d: "I send a clear scope, deliverables, schedule and investment, built around the project rather than an hourly rate." },
  { t: "Production", d: "On-site filming and photography with minimal disruption to athletes, staff and game-day operations." },
  { t: "Post and delivery", d: "Edit, color and sound, with review rounds and files cut for every channel the work will live on." },
];

export default function CapabilitiesPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "WebPage", name: seo.title, description: seo.description, path: seo.path, crumbs: [{ name: "Capabilities", path: seo.path }] })} />
      <section className="shell pb-16 pt-36 md:pt-48">
        <p className="meta rec mb-6">Capabilities</p>
        <h1 className="display-xl max-w-[13ch]">
          <LineReveal lines={["Made for the moment.", <span key="b" className="feel font-normal">Meaningful for a lifetime.</span>]} />
        </h1>
        <p className="mt-8 max-w-xl text-[1.125rem] text-ivory/85">
          I run AmbrinaCaptures as an independent, woman-owned production company, and you work with me directly.
          Whether you&apos;re a team, a brand, a family or an athlete, I&apos;ll shape the work around what you actually need, from
          a single portrait session to a full season. Not sure what that looks like yet? That&apos;s what the first conversation is for.
        </p>
        <span className="sr-only">{brandLines.lifetime}</span>
      </section>

      <section aria-labelledby="services-title" className="shell pb-24 md:pb-32">
        <h2 id="services-title" className="sr-only">
          What AmbrinaCaptures offers
        </h2>
        <CapabilitiesList detailed />
        <p className="meta mb-4 mt-14">A closer look</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {servicePages.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="link-arrow">
                {s.name} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Partnerships />

      <section aria-labelledby="process-title" className="shell py-24 md:py-32">
        <Reveal>
          <p className="meta rec mb-5">How a project runs</p>
          <h2 id="process-title" className="display-lg">
            Clear from the first call.
          </h2>
        </Reveal>
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {process.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.06} className="border-t border-line pt-6">
              <p className="meta tabular-nums">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display-sm mt-3">{s.t}</h3>
              <p className="mt-3 text-mute">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-14 max-w-xl text-ivory/85">
          Based in Phoenix and available to travel for national productions.{" "}
          <Link href="/contact?path=project" className="underline underline-offset-4 hover:text-white">
            Start a project
          </Link>{" "}
          or{" "}
          <Link href="/contact?path=session" className="underline underline-offset-4 hover:text-white">
            book a session
          </Link>
          .
        </p>
      </section>

      <ClosingCta />
    </>
  );
}
