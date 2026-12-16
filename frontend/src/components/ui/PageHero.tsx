"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { WaveArt } from "@/components/ui/WaveArt";
import { Parallax } from "@/components/ui/motion/Parallax";
import { EASE_OUT } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumbs?: { name: string; href?: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
  className,
  compact = false,
}: PageHeroProps) {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE_OUT },
        };

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-line bg-surface text-foreground dark:border-transparent dark:bg-[#05070f] dark:text-white",
        compact
          ? "pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pt-40"
          : "pb-20 pt-36 sm:pb-24 sm:pt-40 lg:pt-44",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        {/* Brand wave artwork */}
        <div className="absolute inset-0 dark:hidden">
          <Parallax
            className="absolute inset-0"
            range={[0, -30]}
            offset={["start start", "end start"]}
          >
            <WaveArt
              variant="hero"
              preload
              sizes="100vw"
              className="object-cover object-[74%_42%] opacity-95"
            />
          </Parallax>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.94)_28%,rgba(255,255,255,0.6)_54%,rgba(255,255,255,0.06)_84%,rgba(255,255,255,0)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        </div>
        <div className="absolute inset-0 hidden dark:block">
          <Parallax
            className="absolute inset-0"
            range={[0, -30]}
            offset={["start start", "end start"]}
          >
            <WaveArt
              variant="dark"
              sizes="100vw"
              className="object-cover object-[72%_42%] opacity-65"
            />
          </Parallax>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#05070f_0%,rgba(5,7,15,0.93)_30%,rgba(5,7,15,0.58)_56%,rgba(5,7,15,0.24)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05070f] to-transparent" />
        </div>

        {/* Enterprise palette washes + grain */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(109,40,217,0.09),transparent_52%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(14,116,144,0.08),transparent_52%)] dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(34,211,238,0.10),transparent_55%)]" />
        <div className="home-canvas-grain absolute inset-0" />
      </div>

      <Container>
        {breadcrumbs?.length ? (
          <motion.div
            data-reveal=""
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <Breadcrumbs
              items={breadcrumbs}
              className="mb-8 text-muted [&_a:hover]:text-foreground [&_span[aria-current]]:text-foreground/80 dark:text-slate-400 dark:[&_a:hover]:text-white dark:[&_span[aria-current]]:text-slate-200"
            />
          </motion.div>
        ) : null}

        <div
          className={cn(
            "grid items-end gap-10",
            aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:gap-16" : "",
          )}
        >
          <div className="max-w-3xl">
            <motion.p
              data-reveal=""
              className="mb-5 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent dark:text-cyan-300"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
            >
              <motion.span
                aria-hidden="true"
                data-reveal=""
                className="h-px w-6 origin-left bg-accent dark:bg-cyan-300"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : 0.12,
                  ease: EASE_OUT,
                }}
              />
              {eyebrow}
            </motion.p>
            <motion.h1
              data-reveal=""
              className="text-balance text-[36px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[58px]"
              {...rise(0.16)}
            >
              {title}
            </motion.h1>
            <motion.div
              data-reveal=""
              className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 dark:text-slate-300"
              {...rise(0.26)}
            >
              {description}
            </motion.div>
            {actions ? (
              <motion.div
                data-reveal=""
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
                {...rise(0.34)}
              >
                {actions}
              </motion.div>
            ) : null}
          </div>

          {aside ? (
            <motion.div
              data-reveal=""
              className="min-w-0"
              {...rise(0.3)}
            >
              {aside}
            </motion.div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
