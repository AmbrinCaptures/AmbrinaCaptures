import Link from "next/link";
import { HeroReel } from "@/components/HeroReel";
import { LineReveal, Reveal } from "@/components/Reveal";
import { Credibility } from "@/components/sections/Credibility";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Manifesto } from "@/components/sections/Manifesto";
import { CapabilitiesList } from "@/components/sections/CapabilitiesList";
import { Partnerships } from "@/components/sections/Partnerships";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Media } from "@/components/Media";
import { media } from "@/content/media";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* Hero: performance. Full-bleed reel, the brand promise, two paths. */}
      <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-end overflow-hidden">
        <HeroReel />
        <div className="shell relative z-10 pb-28 pt-40 md:pb-32">
          <p className="meta rec mb-6">
            {site.city}, {site.region} · Sports film, editing and photography
          </p>
          <h1 id="hero-title" className="display-xl max-w-[12ch]">
            <LineReveal lines={["Preserving", <>how it <span className="feel font-normal">felt.</span></>]} />
          </h1>
          <p className="mt-8 max-w-xl text-[1.125rem] leading-relaxed text-ivory/90 md:text-[1.25rem]">
            Independent creative production for sport, culture, and the moments that become something more.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/work" className="btn-solid">
              Explore Our Work <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/contact" className="btn-line">
              Start a Project
            </Link>
          </div>
        </div>
        <a
          href="#experience-title"
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
          aria-label="Scroll to the next section"
        >
          <span className="meta">Scroll</span>
          <span className="relative block h-12 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 block h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-ivory motion-reduce:animate-none" />
          </span>
        </a>
      </section>

      <Credibility />
      <FeaturedWork />
      <Manifesto />

      <section aria-labelledby="cap-title" className="shell py-24 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="meta rec mb-5">Capabilities</p>
            <h2 id="cap-title" className="display-lg">
              What I make.
            </h2>
          </Reveal>
          <Link href="/capabilities" className="link-arrow">
            All capabilities <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <CapabilitiesList />
      </section>

      <Partnerships />

      {/* Founder */}
      <section aria-labelledby="founder-title" className="shell grid items-center gap-12 py-24 md:grid-cols-12 md:py-36">
        <div className="md:col-span-5">
          <Media asset={media.founderPortrait} sizes="(min-width: 768px) 40vw, 100vw" priority={false} />
        </div>
        <Reveal className="md:col-span-6 md:col-start-7">
          <p className="meta rec mb-5">Founder</p>
          <h2 id="founder-title" className="display-lg">
            Ambrina Zahara
          </h2>
          <p className="mt-8 max-w-lg text-[1.125rem] leading-relaxed text-ivory/90">
            I&apos;m a filmmaker, editor and photographer working in professional, collegiate and national basketball. I started
            AmbrinaCaptures to make work that keeps its value long after the final whistle, and I&apos;m building it into a
            production company that can carry national campaigns.
          </p>
          <Link href="/about" className="link-arrow mt-8">
            The story behind the company <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>

      <ClosingCta />
    </>
  );
}
