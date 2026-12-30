import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Home-page sector order: restaurants, SaaS, and healthcare first, followed
 * by the remaining sectors. Each card uses content-matched sector photography.
 */
const orderedSlugs = [
  "restaurants-food",
  "saas-startups",
  "healthcare-wellness",
  "ecommerce-retail",
  "real-estate",
  "education-coaching",
  "legal-professional-services",
  "finance-consulting",
];

const orderedIndustries = orderedSlugs
  .map((slug) => industries.find((industry) => industry.slug === slug))
  .filter((industry) => industry !== undefined);

export function HomeIndustries() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative isolate overflow-hidden border-b border-line bg-background py-24 sm:py-32 dark:border-line dark:bg-background"
    >
      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
              <span
                className="h-px w-6 bg-accent dark:bg-accent-bright"
                aria-hidden="true"
              />
              Industries
            </p>
            <h2
              id="industries-heading"
              className="mt-5 text-[36px] font-light leading-[1.01] tracking-[-0.045em] text-foreground sm:text-[52px] lg:text-[64px] dark:text-white"
            >
              Built around how your sector{" "}
              <span className="italic text-accent">
                actually works.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted sm:text-base dark:text-white/60">
              The same core capabilities, shaped around the realities of your
              market. These are the sectors where our thinking applies most
              directly.
            </p>
          </div>
          <ButtonLink
            href="/industries"
            variant="secondary"
            className="shrink-0 dark:border-white/25 dark:text-white"
          >
            Explore industries
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {orderedIndustries.map((industry, index) => {
            // Layout: row 1 = three sector cards, row 2 = three compact
            // sector cards, row 3 = two wider sector cards.
            const compact = index >= 3 && index < 6;
            const wide = index >= 6;
            const linkedServices = industry.services
              .map((slug) =>
                services.find((service) => service.slug === slug),
              )
              .filter((service) => service !== undefined);

            return (
              <Link
                key={industry.slug}
                href="/industries"
                className={cn(
                  "group relative flex flex-col overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_36px_80px_-54px_rgba(10,8,56,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-line dark:bg-surface dark:hover:shadow-none",
                  compact
                    ? "min-h-[380px] lg:col-span-2 lg:min-h-[330px]"
                    : wide
                      ? "min-h-[380px] lg:col-span-3 lg:min-h-[420px]"
                      : "min-h-[380px] lg:col-span-2 lg:min-h-[420px]",
                )}
              >
                {/* Sector imagery */}
                <div
                  className={cn(
                    "relative overflow-hidden bg-[#0b1026]",
                    compact
                      ? "h-40 sm:h-52 lg:h-44"
                      : "h-48 sm:h-52 lg:h-56",
                  )}
                >
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes={
                      wide
                        ? "(min-width: 1024px) 620px, (min-width: 640px) 50vw, 100vw"
                        : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    }
                    style={{
                      objectPosition: industry.imagePosition ?? "50% 50%",
                    }}
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.34)_0%,rgba(6,10,34,0.06)_24%,transparent_46%,rgba(6,10,34,0.08)_62%,rgba(6,10,34,0.52)_100%)]"
                  />
                  <div className="absolute inset-0 flex items-start justify-between gap-3 p-4 sm:p-5">
                    <span
                      className={cn(
                        "grid shrink-0 place-items-center border border-white/25 bg-[#0a0824]/55 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-white/70 group-hover:bg-white group-hover:text-[#4c1d95]",
                        compact ? "h-10 w-10" : "h-12 w-12",
                      )}
                    >
                      <Icon
                        name={industry.icon}
                        className={compact ? "h-4 w-4" : "h-5 w-5"}
                        strokeWidth={1.4}
                      />
                    </span>
                    <span className="pt-1 font-display text-[11px] font-medium tabular-nums tracking-[0.24em] text-white/90 [text-shadow:0_1px_10px_rgba(6,10,34,0.65)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div
                  className={cn(
                    "relative flex flex-1 flex-col",
                    compact ? "p-5 sm:p-6" : "p-6 sm:p-8",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <h3
                    className={cn(
                      "text-balance font-light leading-[1.15] tracking-[-0.03em] text-foreground transition-colors duration-300 group-hover:text-accent dark:text-white dark:group-hover:text-accent-bright",
                      compact ? "text-[20px]" : "text-[24px] sm:text-[28px]",
                    )}
                  >
                    {industry.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2.5 text-muted dark:text-white/55",
                      compact
                        ? "line-clamp-3 text-[13px] leading-6"
                        : "max-w-xl text-[14px] leading-6",
                    )}
                  >
                    {industry.summary}
                  </p>

                  {!compact ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {linkedServices.map((service) => (
                        <span
                          key={service.slug}
                          className="border border-line bg-background/70 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-muted transition-colors group-hover:border-accent/30 group-hover:text-foreground dark:border-white/10 dark:bg-white/[0.03] dark:text-white/50 dark:group-hover:text-white/75"
                        >
                          {service.shortName}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-auto flex items-end justify-between gap-4 pt-7">
                    <span
                      className={cn(
                        "grid place-items-center border border-line-strong text-foreground transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white dark:border-white/20 dark:text-white",
                        compact ? "h-9 w-9" : "h-10 w-10",
                      )}
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="mb-1.5 h-px w-14 bg-line-strong transition-all duration-500 group-hover:w-24 group-hover:bg-accent dark:bg-white/20"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
