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
import { featuredProjects, hasLiveCaseStudy } from "@/content/projects";

const seo = {
  title: "Phoenix Sports Videographer & Photographer | AmbrinaCaptures",
  description:
    "AmbrinaCaptures is a woman-owned sports video production company in Phoenix, Arizona: basketball videography, sports documentaries, video editing and photography for teams, brands and athletes.",
  path: "/",
};

export const metadata: Metadata = pageMetadata({ ...seo, absoluteTitle: true });

/** The home page stays short: one photo, the promise, a taste of the work. Everything else has its own page. */
export default function Home() {
  // The hero video waits for the browser; its poster frame is the first thing people see.
  if (media.hero.kind === "video" && media.hero.poster) preload(media.hero.poster, { as: "image", fetchPriority: "high" });
  const experience = [...credibility.staff.items, ...credibility.events.items].map((i) =>
    i.name === "Grand Canyon University Athletics" ? "GCU Athletics" : i.name,
  );
  // Only projects with a photo or clip appear here.
  const selected = featuredProjects.filter((p) => p.cover).slice(0, 3);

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
            Independent creative production for sport, culture, and the moments that become something more.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/work" className="btn-solid">
              See my work <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/contact" className="btn-line">
              Let&apos;s talk
            </Link>
          </div>
        </div>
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
              I film, edit and photograph sports, mostly basketball, here in Phoenix and wherever the game takes me. I love
              the big plays, but I&apos;m really there for the moments around them: the huddle, the hug after the buzzer,
              the look on a parent&apos;s face. Those are the shots people come back to years later.
            </p>
            <p className="mt-4 max-w-xl text-[1.125rem] leading-relaxed">
              If you have a game, a season or a story you want to remember, I&apos;d love to hear about it.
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

      {/* A taste of the work. */}
      <section aria-labelledby="work-title" className="shell py-24 md:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="meta rec mb-5">Recent work</p>
            <h2 id="work-title" className="display-lg">
              A few favorites.
            </h2>
          </Reveal>
          <Link href="/work" className="link-arrow">
            All work <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className={`grid gap-12 md:gap-8 ${selected.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {selected.map((p, i) => {
            const body = (
              <>
                <div className={`relative aspect-[4/5] overflow-hidden ${selected.length === 2 ? "md:aspect-[4/3]" : ""}`}>
                  <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-film)] group-hover:scale-[1.03]">
                    {p.cover ? <Media asset={p.cover} fill sizes="(min-width: 768px) 30vw, 100vw" /> : null}
                  </div>
                </div>
                <p className="meta mt-5">
                  {p.relationship}
                  {p.year ? ` · ${p.year}` : ""}
                </p>
                <h3 className="display-sm mt-2">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-mute">{p.disciplines.join(", ")}</p>
              </>
            );
            return (
              <Reveal as="li" key={p.slug} delay={i * 0.08}>
                {hasLiveCaseStudy(p) ? (
                  <Link href={`/work/${p.slug}`} className="group block">
                    {body}
                  </Link>
                ) : (
                  <Link href="/work" className="group block" aria-label={`${p.title}, see all work`}>
                    {body}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
