import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { WaveArt } from "@/components/ui/WaveArt";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";
import type { Service } from "@/types";

const order = [
  "ai-chatbots-automation",
  "web-design-development",
  "custom-web-applications",
  "ecommerce-solutions",
  "seo-performance",
  "maintenance-support",
];

const aiSteps = ["Answer", "Qualify", "Book"];

function SupportingPanels() {
  return (
    <div className="flex flex-col gap-5">
      {/* Signature capability — editorial dark panel with wave artwork */}
      <div className="group relative overflow-hidden border border-white/10 bg-[#0a0716] p-6 text-white sm:p-8 dark:border-line dark:bg-[#080512]">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <WaveArt
            variant="card"
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-cover object-[28%_38%] opacity-70 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(158deg,rgba(8,6,18,0.9)_0%,rgba(10,7,26,0.74)_46%,rgba(10,7,26,0.38)_100%)] dark:bg-[linear-gradient(158deg,rgba(8,5,18,0.92)_0%,rgba(10,6,24,0.78)_46%,rgba(10,6,24,0.42)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080612] via-[#080612]/55 to-transparent dark:from-[#080512] dark:via-[#080512]/55" />
        </div>

        <div className="relative">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/70">
              Signature capability
            </p>
            <span className="grid h-10 w-10 place-items-center border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/15">
              <Icon name="bot" className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-12 max-w-sm text-[24px] font-light leading-[1.18] tracking-[-0.03em] text-white sm:text-[28px]">
            AI that answers,{" "}
            <span className="italic text-[#c7b5ff] dark:text-accent">qualifies</span>, and books
            — built into the journey.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2">
            {aiSteps.map((step, index) => (
              <span key={step} className="inline-flex items-center gap-2">
                {index > 0 ? (
                  <ArrowRight
                    className="h-3 w-3 text-white/35"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="border border-white/20 bg-white/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                  {step}
                </span>
              </span>
            ))}
          </div>

          <ButtonLink
            href="/services/ai-chatbots-automation"
            variant="inverse"
            size="sm"
            className="btn-cut-sm mt-8 h-11 px-5 tracking-[0.16em]"
          >
            Explore AI automation
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </div>

      <div className="group relative overflow-hidden border border-line bg-surface/65 p-6 transition-colors hover:border-accent/50 sm:p-7 dark:border-line dark:bg-surface/60 dark:hover:border-accent/50">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
        />
        <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-muted">
          How engagements start
        </p>
        <p className="mt-4 text-sm leading-7 text-muted">
          Start with one problem or the whole system. We shape the scope around
          the outcome, not a fixed package.
        </p>
        <Link
          href="/process"
          className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-text transition-colors hover:text-accent-hover dark:hover:text-white"
        >
          See how we work
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}

export function HomeServices() {
  const ordered = order
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service));

  return (
    <section
      id="capabilities"
      className="relative isolate overflow-clip border-b border-line bg-background py-24 text-foreground sm:py-32 dark:border-line dark:bg-background dark:text-white"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
              <span
                className="h-px w-6 bg-accent dark:bg-accent-bright"
                aria-hidden="true"
              />
              What we do
            </p>
            <h2 className="mt-5 text-[50px] font-light leading-[0.94] tracking-[-0.055em] text-foreground sm:text-[70px] lg:text-[88px] dark:text-white">
              Capabilities
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-xl text-[15px] leading-7 text-muted sm:text-base dark:text-white/65">
              Capabilities that work as one system. Engagements can start
              anywhere, but the value comes from designing the whole system —
              the story, the interface, the build, and the automation layer — so
              each part makes the others stronger.
            </p>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="border-t border-line dark:border-line">
            {ordered.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-5 pl-1 pr-1 transition-colors hover:bg-surface/70 sm:grid-cols-[auto_auto_1fr_auto] sm:gap-6 sm:py-7 dark:border-line dark:hover:bg-surface-2/60"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-px origin-center scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
                />
                <span className="text-[10px] font-semibold tabular-nums tracking-[0.18em] text-accent/80 dark:text-accent-bright/80">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="hidden h-12 w-12 shrink-0 place-items-center border border-line bg-surface text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:grid dark:border-line dark:bg-surface dark:text-white/60">
                  <Icon
                    name={service.icon}
                    className="h-5 w-5"
                    strokeWidth={1.3}
                  />
                </span>

                <span className="min-w-0">
                  <span className="block text-[21px] font-light tracking-[-0.03em] text-foreground transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-accent sm:text-[28px] dark:text-white dark:group-hover:text-accent-bright">
                    {service.name}
                  </span>
                  <span className="mt-1.5 block max-w-xl text-[13px] leading-6 text-muted sm:text-sm dark:text-white/55">
                    {service.tagline}
                  </span>
                </span>

                <span className="mt-0.5 grid h-10 w-10 place-items-center border border-line-strong text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white dark:border-white/20 dark:text-white/60">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div className="lg:sticky lg:top-28">
            <SupportingPanels />
          </div>
        </div>
      </Container>
    </section>
  );
}
