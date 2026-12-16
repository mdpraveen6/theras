"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Line = {
  content: ReactNode;
  className?: string;
};

type LineRevealProps = {
  lines: Line[];
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** `mount` plays on load (heroes); `view` plays on scroll (sections). */
  trigger?: "mount" | "view";
};

/**
 * Masked line-by-line text reveal. Each line sits inside an overflow-hidden
 * wrapper and rises into place, which reads as typographic rather than
 * decorative. The extra bottom padding keeps descenders and commas from being
 * clipped once the line has settled.
 */
export function LineReveal({
  lines,
  as = "div",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.07,
  trigger = "view",
}: LineRevealProps) {
  const reduce = useReducedMotion();
  const Tag = as;

  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span
            key={index}
            className={cn("block", lineClassName, line.className)}
          >
            {line.content}
          </span>
        ))}
      </Tag>
    );
  }

  const motionProps =
    trigger === "mount"
      ? { animate: { y: "0%" } }
      : {
          whileInView: { y: "0%" },
          viewport: { once: true, amount: 0.4 },
        };

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          className={cn(
            "block overflow-hidden pb-[0.12em] -mb-[0.12em]",
            lineClassName,
            line.className,
          )}
        >
          <motion.span
            data-reveal=""
            className="block"
            initial={{ y: "120%" }}
            {...motionProps}
            transition={{
              duration: DURATION.mask,
              delay: delay + index * stagger,
              ease: EASE_OUT,
            }}
          >
            {line.content}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
