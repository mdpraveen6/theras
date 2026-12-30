import type { Metadata } from "next";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { site, whatsappMessageHref } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Explore The RAS portfolio: a flagship website rebuild, live project builds, and clearly labelled concept builds across AI, healthcare, restaurants, and web applications.",
  path: "/portfolio",
  keywords: [
    "The RAS portfolio",
    "AI website examples",
    "web design case studies",
    "live website examples",
    "web application showcase",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
];

const principles = [
  {
    title: "Real work, clearly labelled",
    description:
      "Client projects and self-initiated concepts are never mixed. If it is a concept, we say so.",
  },
  {
    title: "Outcomes over screenshots",
    description:
      "We explain the problem, the decisions, and the build — not just a gallery of pretty screens.",
  },
  {
    title: "Agency: The RAS",
    description:
      "Every project shown here was designed and built in-house. No purchased templates or reposted work.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Work that shows{" "}
            <span className="text-gradient">how we think.</span>
          </>
        }
        description="A flagship in-house rebuild, a live clinic website, and concept builds exploring AI, restaurants, and operational web apps. Every item is labelled honestly."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Start a project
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
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted dark:text-white/55">
              <Sparkles className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              What you will find
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-muted dark:text-white/70">
              <li className="border-b border-line pb-3 dark:border-line">
                <span className="font-medium text-foreground dark:text-white">2 in-house builds</span>
                <br />
                Our own flagship site plus a live clinic website, built with the
                stack and standards we propose.
              </li>
              <li className="border-b border-line pb-3 dark:border-line">
                <span className="font-medium text-foreground dark:text-white">3 concept builds</span>
                <br />
                Self-initiated demonstrations, clearly marked as concepts.
              </li>
              <li>
                <span className="font-medium text-foreground dark:text-white">No invented results</span>
                <br />
                We do not publish fake metrics or client names.
              </li>
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted dark:border-line dark:text-white/55">
              {site.location} · {site.availability}
            </p>
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Selected projects"
              title="Browse by capability."
              description="Filter the work. Open a case study to see the brief, the approach, and what the build demonstrates."
            />
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <PortfolioExplorer />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="How to read this page"
                title="Honesty is part of the portfolio."
                description="You should be able to tell exactly what is client work and what is a capability demonstration. We keep that line visible."
              />
            </Reveal>
            <div className="space-y-3">
              {principles.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="rounded-2xl border border-line bg-background/40 p-5">
                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Have something in mind?"
        description="Bring the problem, not a finished brief. We will help shape the right scope and tell you what is worth building."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
