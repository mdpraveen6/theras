"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT, VIEWPORT } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type SectionIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  eyebrowClassName?: string;
  ruleClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  titleId?: string;
  align?: "left" | "center";
  delay?: number;
};

/**
 * Standard section header choreography: the accent rule draws itself, then the
 * heading and description rise in. Used across the homepage and CTA panels so
 * every section announces itself the same way.
 */
export function SectionIntro({
  eyebrow,
  title,
  description,
  className,
  eyebrowClassName,
  ruleClassName,
  titleClassName,
  descriptionClassName,
  titleId,
  align = "left",
  delay = 0,
}: SectionIntroProps) {
  const reduce = useReducedMotion();
  const baseDelay = reduce ? 0 : delay;

  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <motion.p
        data-reveal=""
        className={cn(
          "flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-[#c4b5fd]",
          align === "center" && "justify-center",
          eyebrowClassName,
        )}
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.4, delay: baseDelay, ease: EASE_OUT }}
      >
        <motion.span
          aria-hidden="true"
          data-reveal=""
          className={cn(
            "h-px w-6 origin-left bg-accent dark:bg-[#c4b5fd]",
            ruleClassName,
          )}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{
            duration: reduce ? 0 : 0.5,
            delay: reduce ? 0 : baseDelay + 0.08,
            ease: EASE_OUT,
          }}
        />
        {eyebrow}
      </motion.p>

      <motion.h2
        data-reveal=""
        id={titleId}
        className={cn(
          "mt-5 text-[34px] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[48px] lg:text-[58px] dark:text-white",
          titleClassName,
        )}
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{
          duration: DURATION.reveal,
          delay: baseDelay + 0.12,
          ease: EASE_OUT,
        }}
      >
        {title}
      </motion.h2>

      {description ? (
        <motion.p
          data-reveal=""
          className={cn(
            "mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base dark:text-white/60",
            descriptionClassName,
          )}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{
            duration: DURATION.reveal,
            delay: baseDelay + 0.2,
            ease: EASE_OUT,
          }}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
