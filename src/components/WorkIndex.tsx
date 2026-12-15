"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useMemo, useState } from "react";
import { disciplines, hasLiveCaseStudy, type Discipline, type Project } from "@/content/projects";
import { Media } from "@/components/Media";

/**
 * The full portfolio as an editorial index: large titles in a list, with a
 * floating frame that previews a project's cover on hover (mouse only). On
 * touch screens a row shows its cover instead. Projects without a cover are
 * text only.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Discipline | "All">("All");
  const [hover, setHover] = useState<Project | null>(null);

  // Only show categories that have published work.
  const cats = useMemo(() => disciplines.filter((d) => projects.some((p) => p.disciplines.includes(d))), [projects]);
  const list = filter === "All" ? projects : projects.filter((p) => p.disciplines.includes(filter));

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 28, mass: 0.6 });

  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        x.set(e.clientX + 28);
        y.set(e.clientY - 120);
      }}
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work by discipline">
        {(["All", ...cats] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`min-h-11 border px-4 text-[0.9375rem] transition-colors ${
              filter === c ? "border-ivory bg-ivory text-ink" : "border-line text-ivory hover:border-ivory/60"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="meta mt-6" aria-live="polite">
        {list.length} {list.length === 1 ? "project" : "projects"}
        {filter === "All" ? "" : ` in ${filter}`}
      </p>

      <ul className="rule mt-6" onPointerLeave={() => setHover(null)}>
        {list.map((p) => {
          const live = hasLiveCaseStudy(p);
          const Row = (
            <div className="grid gap-5 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
              {p.cover ? (
                <div className={`md:hidden ${p.cover.height > p.cover.width ? "max-w-[60%]" : ""}`}>
                  <Media asset={p.cover} sizes="100vw" />
                </div>
              ) : null}
              <h2 className="display-md transition-[color,translate] duration-500 md:col-span-6 md:text-ivory/80 md:group-hover:translate-x-2 md:group-hover:text-ivory">{p.title}</h2>
              <p className="text-[0.9375rem] md:col-span-3">
                {p.organization}
                <span className="meta block">{p.relationship}</span>
              </p>
              <p className="text-[0.9375rem] md:col-span-2">
                {p.disciplines.join(", ")}
                <span className="meta block">{p.role}</span>
              </p>
              <p className="meta md:col-span-1 md:text-right">
                {p.year ?? ""}
                {live ? <span className="mt-1 block text-ivory">Case study →</span> : null}
              </p>
            </div>
          );
          return (
            <li key={p.slug} className="group border-b border-line" onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p.cover ? p : null)}>
              {live ? (
                <Link href={`/work/${p.slug}`} className="block">
                  {Row}
                </Link>
              ) : (
                <>
                  {Row}
                  <p className="sr-only">{p.summary}</p>
                </>
              )}
            </li>
          );
        })}
      </ul>

      {/* Floating preview (decorative; the same information is in each row). */}
      {!reduce ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[340px] md:block"
          style={{ x: sx, y: sy }}
        >
          <AnimatePresence>
            {hover ? (
              <motion.div
                key={hover.slug}
                initial={{ opacity: 0, scale: 0.94, clipPath: "inset(12% 0 0 0)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 0.7, 0.16, 1] }}
                className="shadow-2xl shadow-black/60"
              >
                {hover.cover ? (
                  <div className={hover.cover.height > hover.cover.width ? "mx-auto w-2/3" : undefined}>
                    <Media asset={hover.cover} sizes="340px" />
                  </div>
                ) : null}
                <p className="meta bg-ink/90 px-3 py-2">{hover.summary}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </div>
  );
}
