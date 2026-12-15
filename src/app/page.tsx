import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { LineReveal, Reveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Media } from "@/components/Media";
import { media } from "@/content/media";
import { credibility, site } from "@/content/site";
import { services } from "@/content/services";

const seo = {
  title: "Phoenix Sports Videographer & Photographer | AmbrinaCaptures",
  description:
    "AmbrinaCaptures is a woman-owned sports video production company in Phoenix, Arizona: basketball videography, highlight mixtapes, brand videos, family sessions, headshots and portraits for athletes, teams, brands and families.",
  path: "/",
};

export const metadata: Metadata = pageMetadata({ ...seo, absoluteTitle: true });

/** The home page stays short: the promise, what I can make for you, and who I am. Everything else has its own page. */
export default function Home() {
  // The hero video waits for the browser; its poster frame is the first thing people see.
  if (media.hero.kind === "video" && media.hero.poster) preload(media.hero.poster, { as: "image", fetchPriority: "high" });
  const experience = [...credibility.staff.items, ...credibility.events.items].map((i) =>
    i.name === "Grand Canyon University Athletics" ? "GCU Athletics" : i.name,
  );

  return (
    <>
      <JsonLd data={pageSchema({ name: seo.title, description: seo.description, path: seo.path })} />
      {/* Hero: one full-bleed drone loop, the brand promise, two paths. */}
      <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-end overflow-hidden">
        <Media asset={media.hero} fill labelTop priority sizes="100vw" className="!absolute" imgClassName="object-[70%_center]" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgb(12 12 12 / 0.85) 0%, rgb(12 12 12 / 0.5) 55%, rgb(12 12 12 / 0.15) 100%), linear-gradient(180deg, rgb(12 12 12 / 0.7) 0%, rgb(12 12 12 / 0.1) 25%, rgb(12 12 12 / 0.25) 55%, rgb(12 12 12 / 0.85) 100%)",
          }}
        />
        <div className="shell relative z-10 pb-20 pt-40 md:pb-28">
          <p className="meta rec mb-6 text-ivory/85">
            {site.city}, {site.region} · Sports film, editing and photography
          </p>
          <h1 id="hero-title" className="display-xl max-w-[12ch]">
            <LineReveal lines={["Preserving", <>how it <span className="feel font-normal">felt.</span></>]} />
          </h1>
          <p className="mt-8 max-w-xl text-[1.125rem] leading-relaxed text-ivory/90 md:text-[1.25rem]">
            Videos and photos for athletes, teams, brands and families, made so you can hold on to how it felt.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-solid">
              Book with me <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="#services" className="btn-line">
              See what I offer
            </Link>
          </div>
        </div>
      </section>

      {/* What I can make for you: one real sample and one booking link per service. */}
      <section id="services" aria-labelledby="services-title" className="shell scroll-mt-24 py-24 md:py-32">
        <Reveal className="mb-14 max-w-2xl">
          <p className="meta rec mb-5">What I do</p>
          <h2 id="services-title" className="display-lg">
            What I can make <span className="feel font-normal">for you.</span>
          </h2>
          <p className="mt-6 text-[1.125rem] leading-relaxed text-ivory/85">
            Pick what you need and tell me a little about it. I&apos;ll send back a plan and a quote that fits.
          </p>
        </Reveal>
        <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08} className="flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Media asset={s.media} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
              </div>
              <h3 className="display-sm mt-6">{s.title}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-ivory/85">{s.text}</p>
              <p className="meta mt-3">{s.sample}</p>
              <Link href={s.type ? `/contact?type=${s.type}` : "/contact"} className="btn-line mt-6 self-start">
                {s.cta} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.16} className="flex">
            <div className="on-ivory flex w-full flex-col justify-between gap-10 bg-ivory p-8 text-ink md:p-10">
              <div>
                <h3 className="display-md">
                  Something <span className="feel font-normal">else?</span>
                </h3>
                <p className="mt-5 text-[1.0625rem] leading-relaxed">
                  Game and event coverage, documentaries, editing your footage, or an idea that doesn&apos;t fit a box.
                  Tell me what you&apos;re planning.
                </p>
              </div>
              <Link href="/contact" className="btn-solid self-start">
                Tell me about it <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </ul>
      </section>

      {/* Experience in one line; the full breakdown lives on About. */}
      <section aria-labelledby="experience-strip" className="border-y border-line">
        <div className="shell flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
          <h2 id="experience-strip" className="meta shrink-0">
            Where I&apos;ve worked
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-ivory/85">
            {experience.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* A hello from the person behind the camera. */}
      <section aria-labelledby="hello-title" className="on-ivory bg-ivory text-ink">
        <div className="shell grid items-center gap-10 py-20 md:grid-cols-12 md:gap-12 md:py-28">
          <div className="md:col-span-4">
            <Media asset={media.founderPortrait} sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
          <Reveal className="md:col-span-7 md:col-start-6">
            <h2 id="hello-title" className="display-lg">
              Hi, I&apos;m <span className="feel font-normal">Ambrina.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[1.125rem] leading-relaxed">
              I film, edit and photograph in Phoenix and wherever the work takes me: basketball first, plus families,
              headshots and portraits. I love the big plays, but I&apos;m really there for the moments around them: the
              huddle, the hug after the buzzer, a kid waving at the camera. Those are the shots people come back to.
            </p>
            <p className="mt-4 max-w-xl text-[1.125rem] leading-relaxed">
              If you have a game, a season, a family or a story you want to remember, I&apos;d love to hear about it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/contact" className="btn-solid">
                Say hello <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/about" className="link-arrow">
                My story <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
