import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WaveArt } from "@/components/ui/WaveArt";

const quickLinks = [
  { href: "#capabilities", label: "Capabilities", number: "01" },
  { href: "#work", label: "Selected work", number: "02" },
  { href: "#process", label: "How we work", number: "03" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] items-center overflow-hidden border-b border-line bg-background pb-10 pt-[104px] text-foreground sm:min-h-[700px] sm:pb-14 sm:pt-[132px] lg:min-h-[800px] lg:pb-16 lg:pt-[172px] dark:border-line dark:bg-background dark:text-white">
      {/* Wave artwork backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Light mode: airy left for typography, waves untouched on the right */}
        <div className="absolute inset-0 dark:hidden">
          <WaveArt
            variant="hero"
            preload
            sizes="100vw"
            className="object-cover object-[70%_42%] sm:object-center"
          />
          <div className="absolute inset-0 bg-[#f5f7fb]/80 sm:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(245,247,251,0.97)_0%,rgba(245,247,251,0.93)_30%,rgba(245,247,251,0.58)_52%,rgba(245,247,251,0.08)_72%,rgba(245,247,251,0)_100%)] sm:block" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/45 to-transparent" />
        </div>

        {/* Dark mode */}
        <div className="absolute inset-0 hidden dark:block">
          <WaveArt
            variant="dark"
            sizes="100vw"
            className="object-cover object-[68%_45%] opacity-85 sm:object-center"
          />
          <div className="absolute inset-0 bg-[#0a0614]/80 sm:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,6,20,0.94)_0%,rgba(10,6,20,0.84)_34%,rgba(10,6,20,0.46)_62%,rgba(10,6,20,0.24)_100%)] sm:block" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0a0614] via-[#0a0614]/45 to-transparent" />
        </div>
      </div>

      <Container className="relative">
        <div className="max-w-[780px]">
          <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/70 dark:text-white/65">
            <span
              className="h-px w-7 bg-accent dark:bg-accent-bright"
              aria-hidden="true"
            />
            The RAS · AI-native technology studio
          </p>

          <h1 className="mt-6 text-[36px] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:mt-7 sm:text-[56px] lg:text-[68px] xl:text-[78px] dark:text-white">
            <span className="hero-line">
              <span className="hero-line-inner">Websites, software,</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner">and AI.</span>
            </span>
            <span className="hero-line mt-1 sm:mt-2">
              <span className="hero-line-inner font-light italic tracking-[-0.04em] text-accent">
                Built as one system.
              </span>
            </span>
          </h1>

          <p className="hero-sub mt-6 max-w-[540px] text-[14px] leading-6 text-muted sm:mt-7 sm:text-[15px] sm:leading-7 dark:text-white/70">
            <span className="font-medium text-foreground dark:text-white">
              The RAS is a founder-led technology studio.
            </span>{" "}
            We design and build AI-native websites, custom applications,
            commerce experiences, and automation for businesses that value
            clarity over noise — with one clear team from first conversation to
            launch.
          </p>

          <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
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
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <nav
            aria-label="Explore the homepage"
            className="mt-10 flex max-w-[600px] flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-5 sm:mt-12 dark:border-white/15"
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
                <span className="text-accent dark:text-accent-bright">
                  {link.number}
                </span>
                {link.label}
                <ArrowDown
                  className="h-3 w-3 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  );
}
