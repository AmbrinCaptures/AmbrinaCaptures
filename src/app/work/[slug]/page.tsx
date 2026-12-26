import type { Metadata } from "next";
import { pageMetadata, pageSchema, videoSchema } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, publishedProjects, relatedProjects, hasLiveCaseStudy, type Deliverable } from "@/content/projects";
import { Media } from "@/components/Media";
import { ProjectMeta } from "@/components/ProjectMeta";
import { FrameReveal, LineReveal, Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { servicesForProject } from "@/content/service-pages";

/** Every page is built ahead of time. Any other address gets the "page not found" page. */
export const dynamicParams = false;

/** One page per project with a published case study; drafts answer 404 until then. */
export function generateStaticParams() {
  return publishedProjects.filter(hasLiveCaseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.caseStudy || !hasLiveCaseStudy(p)) return {};
  return pageMetadata({
    title: `${p.title} Case Study`,
    description: p.summary,
    path: `/work/${p.slug}`,
    noindex: p.caseStudy.status === "draft",
  });
}

/** Clearly marked gap for copy Ambrina still needs to supply. */
function Needed({ what }: { what: string }) {
  return (
    <div className="placeholder border border-dashed border-line p-5">
      <p className="meta rec">Content needed</p>
      <p className="mt-2 text-[0.9375rem] opacity-80">{what}</p>
    </div>
  );
}

function DeliverableBlock({ d }: { d: Deliverable }) {
  if (d.embed) {
    const src =
      d.embed.provider === "vimeo"
        ? `https://player.vimeo.com/video/${d.embed.id}?dnt=1`
        : `https://www.youtube-nocookie.com/embed/${d.embed.id}`;
    return (
      <div className="relative aspect-video w-full bg-surface">
        <iframe
          src={src}
          title={d.title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }
  return (
    <Media
      asset={d.asset ?? { kind: "video", alt: d.title, width: 1920, height: 1080, note: "Add a Vimeo/YouTube id or a video file in projects.ts." }}
      sizes="(min-width: 1024px) 80vw, 100vw"
    />
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.caseStudy || !hasLiveCaseStudy(p)) notFound();
  const cs = p.caseStudy;
  const draft = cs.status === "draft";
  const results = cs.results.filter((r) => r.verified);
  const related = relatedProjects(p);
  const services = servicesForProject(p.slug);

  return (
    <article>
      <JsonLd
        data={pageSchema({
          name: `${p.title} Case Study`,
          description: p.summary,
          path: `/work/${p.slug}`,
          crumbs: [
            { name: "Work", path: "/work" },
            { name: p.title, path: `/work/${p.slug}` },
          ],
          extra: {
            mainEntity: {
              "@type": "CreativeWork",
              name: p.title,
              description: p.summary,
              creator: { "@id": `${site.url}/#business` },
              ...(p.year ? { dateCreated: p.year.slice(0, 4) } : {}),
              url: `${site.url}/work/${p.slug}`,
              video: cs.deliverables.flatMap((d) => videoSchema(`${p.title}: ${d.title.replace(" (sound on)", "")}`, d.asset)),
            },
          },
        })}
      />

      {draft ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 py-3 text-center backdrop-blur">
          <p className="meta rec">Draft case study: placeholders shown. Hidden from search and not linked until published.</p>
        </div>
      ) : null}

      {/* Full-screen cinematic opening */}
      <header className="relative flex min-h-[100svh] items-end overflow-hidden">
        <Media asset={cs.hero} fill labelTop priority sizes="100vw" className="!absolute" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgb(12 12 12 / 0.5) 0%, rgb(12 12 12 / 0) 35%, rgb(12 12 12 / 0.92) 100%)" }}
        />
        <div className="shell relative z-10 pb-16 pt-40 md:pb-24">
          <p className="meta rec mb-6">
            Case study · {p.disciplines.join(", ")}
          </p>
          <h1 className="display-xl max-w-[16ch]">
            <LineReveal lines={[p.title]} />
          </h1>
          <p className="mt-8 max-w-2xl text-[1.125rem] text-ivory/90 md:text-[1.25rem]">{p.summary}</p>
        </div>
      </header>

      {/* Overview */}
      <section aria-label="Project overview" className="shell py-20 md:py-28">
        <ProjectMeta project={p} className="rule pt-8" />
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <h2 className="meta mb-4">Overview</h2>
            {cs.overview ? (
              <p className="text-[1.25rem] leading-relaxed">{cs.overview}</p>
            ) : (
              <Needed what="Two or three sentences on what this project was and why it mattered." />
            )}
          </Reveal>
          <Reveal className="grid gap-10 sm:grid-cols-2 md:col-span-4 md:col-start-9 md:grid-cols-1" delay={0.08}>
            <div>
              <h2 className="meta mb-3">Scope of work</h2>
              <ul className="space-y-2">
                {cs.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="meta mb-3">Creative responsibilities</h2>
              <ul className="space-y-2">
                {cs.responsibilities.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            {cs.progression?.length ? (
              <div>
                <h2 className="meta mb-3">How my role grew</h2>
                <ol className="space-y-2">
                  {cs.progression.map((r) => (
                    <li key={r.year} className="flex gap-4">
                      <span className="meta w-10 shrink-0 pt-0.5 tabular-nums">{r.year}</span>
                      <span>{r.role}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      {/* Thinking: challenge and approach. Published pages leave it out until there is something real to say. */}
      {draft || cs.challenge || cs.approach ? (
      <section aria-label="Creative thinking" className="on-ivory bg-ivory text-ink">
        <div className="shell grid gap-16 py-24 md:grid-cols-2 md:gap-20 md:py-32">
          <Reveal>
            <h2 className="display-md">The challenge</h2>
            <div className="mt-6 text-[1.125rem] leading-relaxed">
              {cs.challenge ? <p>{cs.challenge}</p> : <Needed what="What made this hard: the timeline, the access, the brief, the stakes." />}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-md">
              The <span className="feel font-normal">approach</span>
            </h2>
            <div className="mt-6 text-[1.125rem] leading-relaxed">
              {cs.approach ? <p>{cs.approach}</p> : <Needed what="How you solved it: the creative decisions, the shots you chased, how you cut it." />}
            </div>
          </Reveal>
        </div>
      </section>
      ) : null}

      {/* Final deliverables */}
      <section aria-labelledby="deliverables" className="shell py-24 md:py-32">
        <h2 id="deliverables" className="display-md mb-12">
          The work
        </h2>
        <div className="space-y-16">
          {cs.deliverables.map((d) => (
            <figure key={d.title} className={d.asset && d.asset.height > d.asset.width ? "mx-auto max-w-sm" : undefined}>
              <FrameReveal>
                <DeliverableBlock d={d} />
              </FrameReveal>
              <figcaption className="meta mt-4">{d.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Behind the scenes */}
      {cs.bts.length ? (
        <section aria-labelledby="bts" className="shell pb-24 md:pb-32">
          <h2 id="bts" className="display-md mb-12">
            Behind the camera
          </h2>
          <div className="grid gap-6 md:grid-cols-12">
            {cs.bts.map((b, i) => (
              <FrameReveal
                key={b.alt}
                delay={i * 0.06}
                className={i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5 md:mt-24" : "md:col-span-6 md:col-start-4"}
              >
                <Media asset={b} sizes="(min-width: 768px) 50vw, 100vw" />
              </FrameReveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* Verified results only */}
      {results.length ? (
        <section aria-labelledby="results" className="bg-surface">
          <div className="shell py-20 md:py-28">
            <h2 id="results" className="meta rec mb-10">
              Results
            </h2>
            <dl className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((r) => (
                <div key={r.label}>
                  <dd className="display-lg">{r.value}</dd>
                  <dt className="mt-3">{r.label}</dt>
                  {r.source ? <p className="meta mt-1">Source: {r.source}</p> : null}
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {/* Related */}
      <section aria-labelledby="related" className="shell py-24 md:py-32">
        <h2 id="related" className="meta rec mb-10">
          Related work
        </h2>
        <ul className="grid gap-10 md:grid-cols-3">
          {related.map((r) => {
            const inner = (
              <>
                {r.cover ? <Media asset={r.cover} sizes="(min-width: 768px) 33vw, 100vw" /> : null}
                <p className="display-sm mt-5">{r.title}</p>
                <p className="meta mt-2">
                  {r.relationship} · {r.disciplines.join(", ")}
                </p>
              </>
            );
            return <li key={r.slug}>{hasLiveCaseStudy(r) ? <Link href={`/work/${r.slug}`}>{inner}</Link> : inner}</li>;
          })}
        </ul>
      </section>

      {/* Inquiry CTA */}
      <section className="shell border-t border-line py-24 md:py-32">
        <h2 className="display-lg max-w-[18ch]">
          Have a project like this? <span className="feel font-normal">Let&apos;s make yours.</span>
        </h2>
        <Link href="/contact?path=project" className="btn-solid mt-10">
          Start a project <span className="arrow" aria-hidden="true">→</span>
        </Link>
        {services.length ? (
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-arrow">
                  {s.name} <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </article>
  );
}
