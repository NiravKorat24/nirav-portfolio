"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Renders the visitor's current year. Falls back to the build year during prerender. */
export function CurrentYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => fallback);
  return <>{year}</>;
}
