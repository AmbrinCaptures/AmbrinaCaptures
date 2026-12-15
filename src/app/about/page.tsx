import type { Metadata } from "next";
import { media } from "@/content/media";
import { brandLines, site } from "@/content/site";
import { Media } from "@/components/Media";
import { FrameReveal, LineReveal, Reveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Credibility } from "@/components/sections/Credibility";
import { Manifesto } from "@/components/sections/Manifesto";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const seo = {
  title: "About Ambrina Zahara, Phoenix Sports Videographer",
  description:
    "Meet Ambrina Zahara, a Phoenix sports videographer, video editor and photographer working in professional, collegiate and women's basketball, and the founder of AmbrinaCaptures.",
  path: "/about",
};

export const metadata: Metadata = pageMetadata(seo);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#founder`,
  name: site.founder,
  jobTitle: "Founder and Creative Director",
  worksFor: { "@id": `${site.url}/#business` },
  homeLocation: { "@type": "Place", name: "Phoenix, Arizona" },
  sameAs: [site.instagram],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "AboutPage", name: seo.title, description: seo.description, path: seo.path, crumbs: [{ name: "About", path: seo.path }] })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />

      <section className="shell grid gap-12 pb-20 pt-36 md:grid-cols-12 md:pt-48">
        <div className="md:col-span-7">
          <p className="meta rec mb-6">About</p>
          <h1 className="display-xl">
            <LineReveal lines={["Ambrina", "Zahara"]} />
          </h1>
          <p className="mt-8 max-w-lg text-[1.25rem] leading-relaxed text-ivory/90">
            Filmmaker, editor and photographer. Founder of {site.name}.
          </p>
        </div>
        <FrameReveal className="md:col-span-5 md:mt-24">
          <Media asset={media.founderPortrait} sizes="(min-width: 768px) 40vw, 100vw" priority />
        </FrameReveal>
      </section>

      {/* Founding story: memory side, told with restraint. */}
      <section aria-labelledby="why-title" className="on-ivory bg-ivory text-ink">
        <div className="shell grid gap-12 py-24 md:grid-cols-12 md:py-36">
          <Reveal className="md:col-span-5">
            <h2 id="why-title" className="display-lg">
              {brandLines.born}
              <br />
              <span className="feel font-normal">{brandLines.chosen}</span>
            </h2>
          </Reveal>
          <Reveal className="space-y-6 text-[1.125rem] leading-relaxed md:col-span-6 md:col-start-7" delay={0.08}>
            <p>
              A feeling can mean nothing, or it can turn into something you chase forever. From the final buzzer to a family
              photoshoot, I know what these seemingly simple moments are worth.
            </p>
            <p>
              In 2022, in my junior year of high school and a week before my 17th birthday, my older brother passed away. In that
              moment, every photo, every video and every voicemail meant more than any amount of money ever could.
            </p>
            <p>
              I took the pain of losing him and turned it into my mission: to capture memories for the emotion they hold. Six
              months later I bought my first camera and filmed everything I could.
            </p>
            <p>
              Now I&apos;m a junior in college, interning with the Phoenix Suns, and building a life around creating memories and
              capturing them for others.
            </p>
          </Reveal>
        </div>
      </section>

      <Credibility />

      <section aria-labelledby="next-title" className="shell grid gap-12 pb-24 md:grid-cols-12 md:pb-32">
        <Reveal className="md:col-span-5">
          <h2 id="next-title" className="display-md">
            Where it&apos;s going.
          </h2>
        </Reveal>
        <Reveal className="space-y-6 text-[1.0625rem] leading-relaxed text-ivory/90 md:col-span-6 md:col-start-7" delay={0.08}>
          <p>
            Through AmbrinaCaptures I produce independent sports documentaries, commercial video, photography and branded
            content for programs, trainers and athletes. I&apos;m completing a degree in Digital Film alongside that work, and
            everything I learn goes straight back into it.
          </p>
          <p>
            Where I&apos;m headed: the highest level of professional basketball, and a woman-owned production company trusted
            with national campaigns and the stories of the athletes who define them.
          </p>
        </Reveal>
      </section>

      <Manifesto />

      <ClosingCta />
    </>
  );
}
