"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Renders "2023–2027" using the visitor's clock, so it never goes stale. */
export function CopyrightYears({ start }: { start: number }) {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => null);
  return <>{year && year > start ? `${start}–${year}` : start}</>;
}
