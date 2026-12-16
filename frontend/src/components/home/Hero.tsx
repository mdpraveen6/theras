"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WaveArt } from "@/components/ui/WaveArt";
import { LineReveal } from "@/components/ui/motion/LineReveal";
import { Parallax } from "@/components/ui/motion/Parallax";
import { EASE_OUT } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const quickLinks = [
  { href: "#capabilities", label: "Capabilities", number: "01" },
  { href: "#work", label: "Selected work", number: "02" },
  { href: "#process", label: "How we work", number: "03" },
];

export function Hero() {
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
    <section className="relative isolate flex min-h-[640px] items-center overflow-hidden border-b border-line bg-background pb-10 pt-[104px] text-foreground sm:min-h-[700px] sm:pb-14 sm:pt-[132px] lg:min-h-[800px] lg:pb-16 lg:pt-[172px] dark:border-white/10 dark:bg-[#0d0910] dark:text-white">
      {/* Wave artwork backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Light mode: airy left for typography, waves untouched on the right */}
        <div className="absolute inset-0 dark:hidden">
          <Parallax
            className="absolute inset-0"
            range={[0, -36]}
            offset={["start start", "end start"]}
          >
            <WaveArt
              variant="hero"
              preload
              sizes="100vw"
              className="object-cover object-[70%_42%] sm:object-center"
            />
          </Parallax>
          <div className="absolute inset-0 bg-[#f5f7fb]/80 sm:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(245,247,251,0.97)_0%,rgba(245,247,251,0.93)_30%,rgba(245,247,251,0.58)_52%,rgba(245,247,251,0.08)_72%,rgba(245,247,251,0)_100%)] sm:block" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/45 to-transparent" />
        </div>

        {/* Dark mode */}
        <div className="absolute inset-0 hidden dark:block">
          <Parallax
            className="absolute inset-0"
            range={[0, -36]}
            offset={["start start", "end start"]}
          >
            <WaveArt
              variant="dark"
              sizes="100vw"
              className="object-cover object-[68%_45%] opacity-85 sm:object-center"
            />
          </Parallax>
          <div className="absolute inset-0 bg-[#0d0910]/80 sm:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(13,9,16,0.94)_0%,rgba(13,9,16,0.84)_34%,rgba(13,9,16,0.46)_62%,rgba(13,9,16,0.24)_100%)] sm:block" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0d0910] via-[#0d0910]/45 to-transparent" />
        </div>
      </div>

      <Container className="relative">
        <div className="max-w-[780px]">
          <motion.p
            data-reveal=""
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/70 dark:text-white/65"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <motion.span
              aria-hidden="true"
              data-reveal=""
              className="h-px w-7 origin-left bg-accent dark:bg-[#a78bfa]"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduce ? 0 : 0.55,
                delay: reduce ? 0 : 0.1,
                ease: EASE_OUT,
              }}
            />
            The RAS · AI-native technology studio
          </motion.p>

          <LineReveal
            as="h1"
            trigger="mount"
            delay={0.16}
            stagger={0.08}
            className="mt-6 text-[36px] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:mt-7 sm:text-[56px] lg:text-[68px] xl:text-[78px] dark:text-white"
            lines={[
              { content: "Websites, software," },
              { content: "and AI." },
              {
                content: (
                  <span className="font-light italic tracking-[-0.04em] text-accent dark:text-[#c4b5fd]">
                    Built as one system.
                  </span>
                ),
                className: "mt-1 sm:mt-2",
              },
            ]}
          />

          <motion.p
            data-reveal=""
            className="mt-6 max-w-[540px] text-[14px] leading-6 text-muted sm:mt-7 sm:text-[15px] sm:leading-7 dark:text-white/70"
            {...rise(0.44)}
          >
            <span className="font-medium text-foreground dark:text-white">
              The RAS is a founder-led technology studio.
            </span>{" "}
            We design and build AI-native websites, custom applications,
            commerce experiences, and automation for businesses that value
            clarity over noise — with one clear team from first conversation to
            launch.
          </motion.p>

          <motion.div
            data-reveal=""
            className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4"
            {...rise(0.54)}
          >
            <ButtonLink
              href="/contact"
              size="lg"
              className="btn-cut h-14 px-8 tracking-[0.18em]"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/portfolio"
              variant="ghost"
              size="lg"
              className="h-14 px-3 tracking-[0.18em] text-foreground/85 hover:text-accent sm:px-3 dark:text-white/85 dark:hover:text-white"
            >
              Explore our work
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          </motion.div>

          <motion.nav
            aria-label="Explore the homepage"
            data-reveal=""
            className="mt-10 flex max-w-[600px] flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-5 sm:mt-12 dark:border-white/15"
            {...rise(0.64)}
          >
            <span className="text-[8px] font-semibold uppercase tracking-[0.26em] text-muted/70 dark:text-white/40">
              Explore
            </span>
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-accent dark:text-white/65 dark:hover:text-white"
              >
                <span className="text-accent dark:text-[#c4b5fd]">
                  {link.number}
                </span>
                {link.label}
                <ArrowDown
                  className="h-3 w-3 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </motion.nav>
        </div>
      </Container>
    </section>
  );
}
