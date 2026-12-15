"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { philosophyQuote, site } from "@/content/site";
import { media } from "@/content/media";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";

/**
 * The memory side of the brand. The page turns from ink to ivory, the
 * imagery quiets, and a timeline shows the same footage gaining value as
 * years pass: the signature idea of the increasing value of a moment.
 */
const stages = [
  { when: "Game day", what: "Footage is content.", note: "Posted, shared, scrolled past by the weekend." },
  { when: "The season ends", what: "Footage is a record.", note: "The only way back to a team that will never play together again." },
  { when: "The career turns", what: "Footage is proof.", note: "Of the work, the comeback from injury, the version of you that got there." },
  { when: "Years later", what: "Footage is a gift.", note: "To the athlete, their family and the person they become." },
];

function Stage({ i, progress, s }: { i: number; progress: MotionValue<number>; s: (typeof stages)[number] }) {
  const start = i / stages.length;
  // Text stays at full contrast; only the marker fills in as the moment gains value.
  const fill = useTransform(progress, [start - 0.02, start + 0.08], ["#f2efe8", "#0c0c0c"]);
  return (
    <li className="relative pt-8">
      <motion.span
        style={{ backgroundColor: fill }}
        className="absolute left-0 top-[-5px] block h-[11px] w-[11px] rounded-full border border-ink"
        aria-hidden="true"
      />
      <p className="meta">{s.when}</p>
      <p className="display-sm mt-2">{s.what}</p>
      <p className="mt-3 max-w-[16rem] text-[0.9375rem] text-mute-ink">{s.note}</p>
    </li>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const lineScale = useTransform(progress, [0, 1], [0.02, 1]);
  const lineWeight = useTransform(progress, [0, 1], [1, 4]);

  return (
    <section aria-labelledby="manifesto-title" className="on-ivory bg-ivory text-ink">
      <div className="shell py-28 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <p className="meta mb-6">Why AmbrinaCaptures exists</p>
            <h2 id="manifesto-title" className="display-lg">
              The moment ends. <span className="feel font-normal">What it meant doesn&apos;t.</span>
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-[1.125rem] leading-relaxed md:col-span-5 md:col-start-8 md:pt-4" delay={0.1}>
            <p>
              A game lasts two hours. The feeling of it fades much faster than that. Athletes graduate, seasons end, careers
              change direction, and the details people swore they would never forget start to blur.
            </p>
            <p>
              Footage holds what memory can&apos;t. That is why I treat every frame as something that will be worth more in ten
              years than it is tonight, and why AmbrinaCaptures is built around preserving how it felt.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-end gap-10 md:mt-20 md:grid-cols-12">
          <figure className="md:col-span-7">
            <Media asset={media.manifestoStill} imgClassName="memory-image" sizes="(min-width: 768px) 58vw, 100vw" />
          </figure>
          <Reveal className="md:col-span-5">
            <blockquote>
              <p className="feel text-[1.75rem] leading-[1.2] md:text-[2.25rem]">&ldquo;{philosophyQuote}&rdquo;</p>
              <footer className="meta mt-6">
                {site.founder}, Founder
              </footer>
            </blockquote>
          </Reveal>
        </div>
        <div ref={ref} className="mt-24 md:mt-32">
          <p className="meta mb-8">The value of a moment, over time</p>
          <div className="relative">
            <motion.div
              aria-hidden="true"
              className="absolute left-0 right-0 top-0 origin-left bg-ink"
              style={{ scaleX: lineScale, height: lineWeight }}
            />
            <div aria-hidden="true" className="rule absolute inset-x-0 top-0" />
            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {stages.map((s, i) => (
                <Stage key={s.when} i={i} s={s} progress={progress} />
              ))}
            </ol>
          </div>
        </div>

      </div>
    </section>
  );
}
