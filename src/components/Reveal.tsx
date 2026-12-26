"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 0.7, 0.16, 1] as const;

/** Fades and lifts content into view once. Static when motion is reduced. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "p";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as;
    return <Plain className={`motion-in ${className ?? ""}`}>{children}</Plain>;
  }
  return (
    <Tag
      className={`motion-in ${className ?? ""}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Tag>
  );
}

/** Cinematic wipe for imagery: the frame opens from the bottom like a shutter. */
export function FrameReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={`motion-in ${className ?? ""}`}>{children}</div>;
  return (
    <motion.div
      className={`motion-in ${className ?? ""}`}
      initial={{ clipPath: "inset(18% 0% 0% 0%)", opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.2, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that rises line by line from behind a mask. */
export function LineReveal({ lines, className, delay = 0 }: { lines: ReactNode[]; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          {reduce ? (
            <span className="motion-in block">{line}</span>
          ) : (
            <motion.span
              className="motion-in block"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, ease, delay: delay + i * 0.12 }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  );
}
