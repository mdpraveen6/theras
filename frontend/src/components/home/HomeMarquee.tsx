"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const words = [
  "Strategy",
  "Design systems",
  "AI agents",
  "Conversion",
  "Web apps",
  "Automation",
  "Performance",
];

export function HomeMarquee() {
  const loop = [...words, ...words];
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, {
    stiffness: 120,
    damping: 30,
  });
  const skewX = useTransform(
    smoothVelocity,
    [-1400, 0, 1400],
    [-2.5, 0, 2.5],
    { clamp: true },
  );

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line bg-surface/30 py-5 sm:py-6"
    >
      <motion.div style={reduce ? undefined : { skewX }}>
        <div className="marquee-mask flex w-max animate-marquee items-center gap-8 sm:gap-12">
          {loop.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="flex shrink-0 items-center gap-8 sm:gap-12"
            >
              <span className="font-display text-2xl font-bold uppercase leading-none tracking-[-0.02em] text-foreground/[0.14] sm:text-4xl">
                {word}
              </span>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-[10px] text-accent">
                ✦
              </span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
