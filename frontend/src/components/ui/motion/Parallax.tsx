"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type UseScrollOptions,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Total travel in px across the scroll pass. */
  distance?: number;
  /** Explicit start/end offsets for the transform. Defaults to ±distance. */
  range?: [number, number];
  /** Scroll offsets used to measure progress. */
  offset?: UseScrollOptions["offset"];
  /** Disable below this viewport width (px) to keep mobile scrolling smooth. */
  minWidth?: number;
};

/**
 * Subtle scroll-linked drift. Transform-only, spring-smoothed, and disabled on
 * small screens and for visitors who prefer reduced motion.
 */
export function Parallax({
  children,
  className,
  distance = 28,
  range,
  offset = ["start end", "end start"],
  minWidth = 768,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [minWidth]);

  const { scrollYProgress } = useScroll({ target: ref, offset });
  const [from, to] = range ?? [distance, -distance];
  const rawY = useTransform(scrollYProgress, [0, 1], [from, to]);
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.4 });
  const active = enabled && !reduce;

  return (
    <motion.div
      ref={ref}
      style={active ? { y } : undefined}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
