import type { Metadata } from "next";
import Link from "next/link";
import { brandLines } from "@/content/site";
import { CapabilitiesList } from "@/components/sections/CapabilitiesList";
import { Partnerships } from "@/components/sections/Partnerships";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { LineReveal, Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Capabilities: Sports Video Production, Editing & Photography in Arizona",
  description:
    "Sports and documentary production, brand and campaign video, post-production and sports photography from AmbrinaCaptures, a Phoenix creative production company working nationwide.",
  alternates: { canonical: "/capabilities" },
};

const process = [
  { t: "Conversation", d: "We talk through the goal, the audience and what success looks like for your organization." },
  { t: "Proposal", d: "A clear scope, deliverables, schedule and investment, built around the project rather than an hourly rate." },
  { t: "Production", d: "On-site filming and photography with minimal disruption to athletes, staff and game-day operations." },
  { t: "Post and delivery", d: "Edit, color and sound, with review rounds and files cut for every channel the work will live on." },
];

export default function CapabilitiesPage() {
  return (
    <>
      <section className="shell pb-16 pt-36 md:pt-48">
        <p className="meta rec mb-6">Capabilities</p>
        <h1 className="display-xl max-w-[13ch]">
          <LineReveal lines={["Made for the moment.", <span key="b" className="feel font-normal">Meaningful for a lifetime.</span>]} />
        </h1>
        <p className="mt-8 max-w-xl text-[1.125rem] text-ivory/85">
          Whether you&apos;re a team, a brand or an athlete, I&apos;ll shape the project around what you actually need, from a
          single game day to a full season. Not sure what that looks like yet? That&apos;s what the first conversation is for.
        </p>
        <span className="sr-only">{brandLines.lifetime}</span>
      </section>

      <section aria-labelledby="services-title" className="shell pb-24 md:pb-32">
        <h2 id="services-title" className="sr-only">
          What AmbrinaCaptures offers
        </h2>
        <CapabilitiesList detailed />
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
          <Link href="/contact" className="underline underline-offset-4 hover:text-white">
            Tell me about your project.
          </Link>
        </p>
      </section>

      <ClosingCta />
    </>
  );
}
