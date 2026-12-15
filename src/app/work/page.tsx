import type { Metadata } from "next";
import { publishedProjects } from "@/content/projects";
import { WorkIndex } from "@/components/WorkIndex";
import { LineReveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const seo = {
  title: "Sports Video & Photography Portfolio",
  description:
    "Basketball films, game recaps, event coverage and sports photography by Phoenix sports videographer Ambrina Zahara, including work with the Phoenix Suns, Phoenix Mercury and Nike EYBL Girls.",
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
          Films, photos and edits from the teams, events and athletes I&apos;ve worked with. Each project shows how I was
          involved: on staff, covering an event, or hired directly through AmbrinaCaptures.
        </p>
      </section>
      <section className="shell pb-24" aria-label="Projects">
        <WorkIndex projects={publishedProjects} />
      </section>
      <ClosingCta />
    </>
  );
}
