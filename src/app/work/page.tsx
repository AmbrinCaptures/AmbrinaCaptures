import type { Metadata } from "next";
import Link from "next/link";
import { publishedProjects } from "@/content/projects";
import { WorkIndex } from "@/components/WorkIndex";
import { LineReveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { media } from "@/content/media";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const seo = {
  title: "Sports Video & Photography Portfolio",
  description:
    "Basketball films, game recaps, event coverage and photography I've shot and edited, from my work with Nike EYBL Girls, the Phoenix Suns and GCU Athletics to independent clients of AmbrinaCaptures.",
  path: "/work",
};

export const metadata: Metadata = pageMetadata(seo);

export default function WorkPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "CollectionPage", name: seo.title, description: seo.description, path: seo.path, crumbs: [{ name: "Work", path: seo.path }] })} />
      <section className="shell pb-16 pt-36 md:pb-20 md:pt-48">
        <p className="meta rec mb-6">Work</p>
        <h1 className="display-xl">
          <LineReveal lines={["Work that", <span key="b" className="feel font-normal">stays.</span>]} />
        </h1>
        <p className="mt-8 max-w-xl text-[1.125rem] text-ivory/85">
          Films, photos and edits from the teams, events and athletes I&apos;ve worked with. Each project is labeled with how I
          was involved: employed or interning on an organization&apos;s own team, covering an event, or hired directly by an
          independent client of AmbrinaCaptures.
        </p>
      </section>
      {/* Featured film: the one piece with sound, played on request. */}
      <section aria-labelledby="film-title" className="shell pb-20 md:pb-28">
        <Reveal>
          <figure>
            <Media asset={media.section7Recap} sizes="100vw" />
            <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 id="film-title" className="display-sm">
                Section 7 showcase recap
              </h2>
              <Link href="/work/section-7" className="link-arrow text-[0.9375rem]">
                Read the case study <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Short clips: a GCU men's basketball pregame edit (employment) and Suns content (internship). */}
      <section aria-labelledby="clips-title" className="shell pb-24 md:pb-32">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="clips-title" className="display-sm">
            Game-day clips
          </h2>
          <p className="meta">GCU men&apos;s basketball · Phoenix Suns</p>
        </div>
        <div className="grid gap-4 md:grid-cols-12">
          <figure className="md:col-span-4">
            <Media asset={media.gcuPregame} sizes="(min-width: 768px) 33vw, 100vw" />
            <figcaption className="meta mt-3">GCU men&apos;s basketball · Pregame edit · Employment</figcaption>
          </figure>
          <figure className="md:col-span-8">
            <div className="grid gap-4">
              <Media asset={media.sunsDunks} sizes="(min-width: 768px) 66vw, 100vw" />
              <Media asset={media.sunsBench} sizes="(min-width: 768px) 66vw, 100vw" />
            </div>
            <figcaption className="meta mt-3">Phoenix Suns · Game and bench content · Internship</figcaption>
          </figure>
        </div>
      </section>

      <section className="shell pb-24" aria-labelledby="all-projects">
        <h2 id="all-projects" className="meta mb-6">
          All projects
        </h2>
        <WorkIndex projects={publishedProjects} />
      </section>
      <ClosingCta />
    </>
  );
}
