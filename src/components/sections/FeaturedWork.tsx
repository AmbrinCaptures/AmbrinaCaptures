import Link from "next/link";
import { featuredProjects, hasLiveCaseStudy, type Project } from "@/content/projects";
import { Media } from "@/components/Media";
import { FrameReveal, Reveal } from "@/components/Reveal";

/**
 * Selected Work as an editorial sequence rather than a grid: each project
 * gets its own composition and scale, like spreads in a film magazine.
 */
const layouts = [
  // 1: full-width cinematic
  { frame: "md:col-span-12", text: "md:col-span-5 md:col-start-8", sizes: "100vw" },
  // 2: tall frame left, text low right
  { frame: "md:col-span-5", text: "md:col-span-4 md:col-start-8 md:self-end", sizes: "(min-width: 768px) 42vw, 100vw" },
  // 3: wide frame right, offset down
  { frame: "md:col-span-8 md:col-start-5", text: "md:col-span-4 md:row-start-1 md:self-start", sizes: "(min-width: 768px) 66vw, 100vw" },
  // 4: tall frame centered right
  { frame: "md:col-span-5 md:col-start-7", text: "md:col-span-4 md:col-start-2 md:row-start-1 md:self-center", sizes: "(min-width: 768px) 42vw, 100vw" },
];

function Entry({ project, index }: { project: Project; index: number }) {
  const l = layouts[index % layouts.length];
  const live = hasLiveCaseStudy(project);
  const n = String(index + 1).padStart(2, "0");

  const frame = (
    <FrameReveal className="overflow-hidden">
      <div className="transition-transform duration-[1.4s] ease-[var(--ease-film)] group-hover:scale-[1.03]">
        <Media asset={project.cover} sizes={l.sizes} />
      </div>
    </FrameReveal>
  );

  return (
    <article className="grid gap-6 md:grid-cols-12 md:gap-x-8">
      {live ? (
        <Link href={`/work/${project.slug}`} className={`group block ${l.frame}`} aria-label={`${project.title} case study`}>
          {frame}
        </Link>
      ) : (
        <div className={l.frame}>{frame}</div>
      )}
      <Reveal className={l.text}>
        <p className="meta tabular-nums">
          {n} · {project.relationship}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h3 className="display-md mt-3">{project.title}</h3>
        <p className="meta mt-3">
          {project.disciplines.join(", ")} · {project.role}
        </p>
        <p className="mt-5 max-w-md text-ivory/85">{project.summary}</p>
        {live ? (
          <Link href={`/work/${project.slug}`} className="link-arrow mt-6">
            View case study <span className="arrow" aria-hidden="true">→</span>
          </Link>
        ) : null}
      </Reveal>
    </article>
  );
}

export function FeaturedWork() {
  return (
    <section aria-labelledby="work-title" className="shell py-24 md:py-32">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-24">
        <Reveal>
          <p className="meta rec mb-5">Selected work</p>
          <h2 id="work-title" className="display-lg">
            In the moment.
          </h2>
        </Reveal>
        <Link href="/work" className="link-arrow">
          All work <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="space-y-24 md:space-y-40">
        {featuredProjects.map((p, i) => (
          <Entry key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
