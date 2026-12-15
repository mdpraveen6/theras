import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { site, whatsappMessageHref } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description:
    "The RAS builds AI-powered websites and automation for e-commerce, SaaS, healthcare, real estate, education, restaurants, professional services, and finance.",
  path: "/industries",
  keywords: [
    "AI automation by industry",
    "e-commerce web design",
    "healthcare website automation",
    "SaaS website development",
    "coaching enrollment automation",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Industries", href: "/industries" },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Built for the way your{" "}
            <span className="text-gradient">industry works.</span>
          </>
        }
        description="Every industry has its own buying questions, follow-up rhythm, and operational headaches. We design around the workflow, not a generic template."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Discuss your industry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={whatsappMessageHref}
              variant="outline-inverse"
              size="lg"
            >
              Talk on WhatsApp
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-white/10 dark:bg-[#0b0f1d]/75 dark:shadow-none">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted dark:text-slate-400">
              One approach
            </p>
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-foreground dark:text-white">
              Understand the buying journey first. Then design the site and the
              automation around it.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm text-muted dark:border-white/10 dark:text-slate-300">
              {[
                "Industry-specific questions",
                "Relevant integrations",
                "A clear next step for visitors",
                "No invented case studies",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent dark:text-cyan-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted dark:border-white/10 dark:text-slate-400">
              {site.location} · {site.availability}
            </p>
          </div>
        }
      />

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Where we work"
              title="Eight industries we design for."
              description="If yours is not listed, that is not a no. It means we will ask more questions before claiming expertise."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={(index % 2) * 0.05}>
                <article
                  id={industry.slug}
                  className="h-full scroll-mt-32 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-background/60 text-accent">
                      <Icon name={industry.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-foreground">
                        {industry.name}
                      </h2>
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        {industry.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Common challenges
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {industry.challenges.map((challenge) => (
                          <li
                            key={challenge}
                            className="flex items-start gap-2 text-[13px] leading-5 text-foreground/90"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted/60" />
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                        How we help
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {industry.solutions.slice(0, 3).map((solution) => (
                          <li
                            key={solution}
                            className="flex items-start gap-2 text-[13px] leading-5 text-foreground/90"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {industry.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-background/50 px-2 py-1 text-[10px] font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    {industry.services.map((serviceSlug) => {
                      const service = services.find(
                        (item) => item.slug === serviceSlug,
                      );
                      if (!service) return null;
                      return (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="text-[11px] font-medium text-accent underline-offset-4 hover:underline"
                        >
                          {service.shortName} →
                        </Link>
                      );
                    })}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Not listed?"
                title="We would rather ask than pretend."
                description="If your industry is not here, tell us how your customers buy and where the process breaks. We will be honest about whether we can add value."
              />
            </div>
            <ButtonLink href="/contact" variant="secondary" className="shrink-0">
              Tell us about it
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CTASection
        title="Let’s map your industry journey."
        description="We will look at how enquiries reach you, where they get stuck, and what a useful website and automation layer should do differently."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
