"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * SSR-safe reduced-motion flag.
 *
 * Framer's `useReducedMotion` reads `matchMedia` during the first render, so a
 * visitor with reduced motion enabled receives a different tree than the one
 * the server rendered and React throws a hydration error. This wrapper reports
 * `false` for the server render and the hydration pass, then switches to the
 * real preference once mounted. The `[data-reveal]` CSS fallback keeps content
 * visible in the meantime, and the post-mount switch removes the motion.
 */
export function useReducedMotion() {
  const prefersReduced = useFramerReducedMotion();
  const hydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return hydrated && Boolean(prefersReduced);
}
