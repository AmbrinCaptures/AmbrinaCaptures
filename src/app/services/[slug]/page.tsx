import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Media } from "@/components/Media";
import { FrameReveal, LineReveal, Reveal } from "@/components/Reveal";
import { getProject, hasLiveCaseStudy } from "@/content/projects";
import { getServicePage, servicePages } from "@/content/service-pages";
import { site } from "@/content/site";
import { pageMetadata, pageSchema } from "@/lib/seo";

/** Every page is built ahead of time. Any other address gets the "page not found" page. */
export const dynamicParams = false;

/** One page per thing people search for. The words live in src/content/service-pages.ts. */
export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getServicePage((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.description, path: `/services/${s.slug}` });
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const s = getServicePage((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const tall = s.media.height > s.media.width;
  const proof = s.proof.slugs.map(getProject).filter((p) => p !== undefined).filter(hasLiveCaseStudy);
  const others = servicePages.filter((x) => x.slug !== s.slug);
  const book = `/contact?type=${s.type}`;

  return (
    <>
      <JsonLd
        data={pageSchema({
          name: s.title,
          description: s.description,
          path,
          crumbs: [
            { name: "Capabilities", path: "/capabilities" },
            { name: s.name, path },
          ],
          extra: {
            mainEntity: {
              "@type": "Service",
              name: s.name,
              description: s.description,
              provider: { "@id": `${site.url}/#business` },
              areaServed: { "@type": "City", name: site.city },
              url: `${site.url}${path}`,
            },
          },
        })}
      />

      <section className="shell grid items-end gap-12 pb-20 pt-32 md:grid-cols-12 md:pb-28 md:pt-40">
        <div className={tall ? "md:col-span-7" : "md:col-span-12"}>
          <p className="meta rec mb-6">
            <Link href="/capabilities" className="hover:text-ivory">
              Capabilities
            </Link>{" "}
            / {s.name}
          </p>
          <h1 className={`${tall ? "display-lg" : "display-xl"} max-w-[15ch]`}>
            <LineReveal lines={[<span key="a">{s.headline[0]} </span>, <span key="b" className="feel font-normal">{s.headline[1]}</span>]} />
          </h1>
          <p className="mt-8 max-w-xl text-[1.125rem] leading-relaxed text-ivory/90 md:text-[1.25rem]">{s.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={book} className="btn-solid">
              {s.cta} <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/work" className="btn-line">
              See the work
            </Link>
          </div>
        </div>
        <figure className={tall ? "mx-auto w-full max-w-[22rem] md:col-span-4 md:col-start-9" : "md:col-span-12"}>
          <Media asset={s.media} priority sizes={tall ? "352px" : "100vw"} />
          <figcaption className="meta mt-3">{s.mediaNote}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="gets-title" className="shell pb-24 md:pb-32">
        <h2 id="gets-title" className="display-md mb-10">
          What you get
        </h2>
        <dl className="rule">
          {s.gets.map((g) => (
            <Reveal key={g.t} className="grid gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-8">
              <dt className="display-sm md:col-span-5">{g.t}</dt>
              <dd className="text-[1.0625rem] leading-relaxed text-ivory/85 md:col-span-6 md:col-start-7">{g.d}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section aria-labelledby="proof-title" className="on-ivory bg-ivory text-ink">
        <div className="shell py-24 md:py-32">
          <div className="grid gap-8 md:grid-cols-12">
            <h2 id="proof-title" className="display-lg md:col-span-7">
              {s.proof.title}
            </h2>
            <p className="text-[1.125rem] leading-relaxed md:col-span-5 md:self-end">{s.proof.text}</p>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {proof.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group block">
                  {p.cover ? (
                    <FrameReveal delay={i * 0.06}>
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <Media asset={p.cover} fill sizes="(min-width: 768px) 33vw, 100vw" />
                      </div>
                    </FrameReveal>
                  ) : null}
                  <h3 className="display-sm mt-5">{p.title}</h3>
                  <p className="meta mt-2">
                    {p.relationship} · {p.role}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="questions-title" className="shell grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <h2 id="questions-title" className="display-md md:col-span-4">
          Before you ask
        </h2>
        <div className="rule md:col-span-7 md:col-start-6">
          {s.questions.map((x) => (
            <div key={x.q} className="border-b border-line py-7">
              <h3 className="text-[1.25rem] font-semibold leading-snug">{x.q}</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-ivory/85">{x.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="book-title" className="shell border-t border-line py-24 md:py-32">
        <h2 id="book-title" className="display-lg max-w-[16ch]">
          Tell me the date. <span className="feel font-normal">I&apos;ll tell you the plan.</span>
        </h2>
        <Link href={book} className="btn-solid mt-10">
          {s.cta} <span className="arrow" aria-hidden="true">→</span>
        </Link>
        <p className="meta mb-4 mt-20">Looking for something else?</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="link-arrow">
                {o.name} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
