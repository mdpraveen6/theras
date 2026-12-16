"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type ScrollTrackProps = {
  children: ReactNode;
  className?: string;
  /** Number of stops marked on the rail. */
  steps?: number;
};

/**
 * A thin process rail that fills as the section scrolls through the viewport.
 * The rail is desktop-only; the cards themselves still reveal on mobile.
 */
export function ScrollTrack({
  children,
  className,
  steps = 4,
}: ScrollTrackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 62%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="relative mb-7 hidden h-px bg-line lg:block dark:bg-white/10"
      >
        <motion.div
          className="absolute inset-y-0 left-0 w-full origin-left bg-accent dark:bg-[#c4b5fd]"
          style={{ scaleX: reduce ? 1 : progress }}
        />
        <div className="absolute inset-0 flex justify-between">
          {Array.from({ length: steps }).map((_, index) => (
            <span
              key={index}
              className={cn(
                "relative -top-[3px] h-[7px] w-[7px] rotate-45 border border-line-strong bg-background dark:border-white/25 dark:bg-[#0d0910]",
                index === 0 &&
                  "border-accent bg-accent dark:border-[#c4b5fd] dark:bg-[#c4b5fd]",
              )}
            />
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
