import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { LineReveal, Reveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { BookingSteps } from "@/components/sections/BookingSteps";
import { Media } from "@/components/Media";
import { media } from "@/content/media";
import { credibility, site } from "@/content/site";
import { services } from "@/content/services";

const seo = {
  title: "Phoenix Sports Videographer & Photographer | AmbrinaCaptures",
  description:
    "I'm Ambrina Zahara, a Phoenix filmmaker and the founder of AmbrinaCaptures, my independent, woman-owned production company: sports and athlete films, brand video, editing, family photos, headshots and portraits.",
  path: "/",
};

export const metadata: Metadata = pageMetadata({ ...seo, absoluteTitle: true });

/** The home page stays short: the promise and the person behind it, then what I can capture for you. Everything else has its own page. */
export default function Home() {
  // The hero video waits for the browser; its poster frame is the first thing people see.
  if (media.hero.kind === "video" && media.hero.poster) preload(media.hero.poster, { as: "image", fetchPriority: "high" });
  // Nike EYBL leads the list; the rest follow in the order About shows them.
  const all = [...credibility.staff.items, ...credibility.events.items];
  const experience = [...all.filter((i) => i.name === "Nike EYBL Girls"), ...all.filter((i) => i.name !== "Nike EYBL Girls")].map((i) =>
    i.name === "Grand Canyon University Athletics" ? "GCU Athletics" : i.name,
  );

  return (
    <>
      <JsonLd data={pageSchema({ name: seo.title, description: seo.description, path: seo.path })} />
      {/* Hero: full-bleed drone loop, the brand promise, Ambrina's portrait, two paths. */}
      <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-end overflow-hidden">
        <Media asset={media.hero} fill labelTop priority sizes="100vw" className="!absolute" imgClassName="object-[45%_center] md:origin-left md:scale-[1.45] md:object-left" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgb(12 12 12 / 0.85) 0%, rgb(12 12 12 / 0.5) 55%, rgb(12 12 12 / 0.15) 100%), linear-gradient(180deg, rgb(12 12 12 / 0.7) 0%, rgb(12 12 12 / 0.1) 25%, rgb(12 12 12 / 0.25) 55%, rgb(12 12 12 / 0.85) 100%)",
          }}
        />
        <div className="shell relative z-10 grid gap-10 pb-20 pt-32 md:grid-cols-12 md:items-end md:pb-28 md:pt-40">
          {/* The person behind the camera, first thing on the page. */}
          <figure className="order-2 w-44 justify-self-end sm:w-52 md:col-span-3 md:col-start-10 md:w-full">
            <div className="hero-portrait md:translate-x-[min(4vw,3rem)]">
              <Media asset={media.founderPortrait} priority sizes="(min-width: 768px) 22vw, 208px" />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-end gap-x-4 gap-y-1 text-right">
              <span className="meta text-ivory/85">{site.founder}, founder</span>
              <Link href="/about" className="link-arrow text-[0.9375rem]">
                My story <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </figcaption>
          </figure>
          <div className="order-1 md:col-span-7">
            <p className="hero-eyebrow rec mb-7">
              {site.city} sports videographer, editor <span className="whitespace-nowrap">and photographer</span>
            </p>
            <h1 id="hero-title" className="display-xl max-w-[12ch]">
              <LineReveal lines={["Preserving", <>how it <span className="feel font-normal">felt.</span></>]} />
            </h1>
            <p className="mt-8 max-w-[34rem] text-[1.25rem] font-medium leading-snug text-ivory md:text-[1.5rem]">
              From the final buzzer to the family photo, I film, edit and photograph the moments you&apos;ll want to feel
              again.
            </p>
            <p className="meta mt-4 text-ivory/80">
              Videographer and editor intern with the Phoenix Suns · {credibility.recognition.replace(/\.$/, "")}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact?path=project" className="btn-solid">
                Start a project <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/contact?path=session" className="btn-line">
                Book a session
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What I can capture for you: one real sample and one booking link per service. */}
      <section id="services" aria-labelledby="services-title" className="shell scroll-mt-24 py-24 md:py-32">
        <Reveal className="mb-14 max-w-2xl">
          <p className="meta rec mb-5">What I do</p>
          <h2 id="services-title" className="display-lg">
            What I can capture <span className="feel font-normal">for you.</span>
          </h2>
          <p className="mt-6 text-[1.125rem] leading-relaxed text-ivory/85">
            Sports and brand films come first, with editing, portraits and family sessions alongside. Pick what you need
            and I&apos;ll send back a plan and a quote that fits.
          </p>
          <p className="meta mt-4 text-ivory/80">Every photo and video below was shot and edited by me.</p>
        </Reveal>
        <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08} className="group flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Media asset={s.media} fill className="zoom-on-hover" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
              </div>
              <p className="meta mt-6">{s.category}</p>
              <h3 className="display-sm mt-2">{s.title}</h3>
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
                  Game and event coverage, documentaries, recurring content, editing your footage, or an idea that
                  doesn&apos;t fit a box. Tell me what you&apos;re planning.
                </p>
              </div>
              <Link href="/contact?path=project" className="btn-solid self-start">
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

      <BookingSteps />

      <ClosingCta />
    </>
  );
}
