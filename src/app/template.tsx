"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

// The first page a visitor lands on paints immediately (no fade), so content
// is visible before scripts load. Later navigations get the transition.
let firstPaint = true;

/** Seamless page transition: a short fade on every navigation after the first. */
export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = !firstPaint;
  useEffect(() => {
    firstPaint = false;
  }, []);
  return (
    <motion.div
      initial={animateIn ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 0.7, 0.16, 1] }}
    >
      {children}
    </motion.div>
  );
}
