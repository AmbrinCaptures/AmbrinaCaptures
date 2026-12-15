import type { Metadata } from "next";
import { media } from "@/content/media";
import { brandLines, credibility, philosophyQuote, site } from "@/content/site";
import { Media } from "@/components/Media";
import { FrameReveal, LineReveal, Reveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const metadata: Metadata = {
  title: "About Ambrina Zahara, Founder",
  description:
    "Ambrina Zahara is a Phoenix filmmaker, video editor and photographer working in professional, collegiate and national basketball, and the founder of AmbrinaCaptures.",
  alternates: { canonical: "/about" },
};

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
              I learned early how quickly the details of a person can slip away. After losing someone close to me, the photos
              and videos we had became the most valuable things I owned. Not because they were beautiful, but because they held
              what memory couldn&apos;t.
            </p>
            <p>
              That changed how I work. When I film a game, a season or an athlete, I&apos;m making something for today&apos;s
              audience and for the person who will watch it years from now. The athlete after the last game. The parent in the
              stands. The kid who grows up to see what they did.
            </p>
            <p className="feel text-[1.5rem] leading-snug">&ldquo;{philosophyQuote}&rdquo;</p>
          </Reveal>
        </div>
      </section>

      {/* The work so far */}
      <section aria-labelledby="path-title" className="shell grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-5">
          <h2 id="path-title" className="display-md">
            Built in the game.
          </h2>
        </Reveal>
        <Reveal className="space-y-6 text-[1.0625rem] leading-relaxed text-ivory/90 md:col-span-6 md:col-start-7" delay={0.08}>
          <p>
            My work has taken me inside the Phoenix Suns and Phoenix Mercury as a video content editor, across 18 NCAA Division I
            programs at Grand Canyon University, and onto the floor at Nike EYBL Girls, Section 7, HoopHall West and the Pro
            Bowl. {credibility.recognition}
          </p>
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

      <section aria-label="Ambrina at work" className="shell pb-8">
        <FrameReveal className="md:w-7/12 md:ml-auto">
          <Media asset={media.founderAtWork} sizes="(min-width: 768px) 58vw, 100vw" />
        </FrameReveal>
      </section>

      <ClosingCta />
    </>
  );
}
