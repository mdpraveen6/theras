import type { Metadata } from "next";
import { ArrowUpRight, Check, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { processSteps } from "@/data/process";
import { site, whatsappMessageHref } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Process",
  description:
    "A clear nine-stage process from first consultation to launch and support, with defined responsibilities and communication at every step.",
  path: "/process",
  keywords: [
    "web development process",
    "project delivery",
    "website planning",
    "design process",
    "development milestones",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Process", href: "/process" },
];

const promises = [
  {
    icon: MessageSquare,
    title: "You always know the next step",
    detail:
      "Each stage ends with a clear decision, deliverable, or approval. No silent weeks.",
  },
  {
    icon: ShieldCheck,
    title: "Scope before work",
    detail:
      "Timeline and cost are agreed in writing before the build begins. Changes are quoted before they happen.",
  },
  {
    icon: Sparkles,
    title: "Nothing critical is assumed",
    detail:
      "Integrations, content, and ownership are confirmed early so launch is not a surprise.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={
          <>
            A calm path from{" "}
            <span className="text-gradient">idea to launch.</span>
          </>
        }
        description="Nine deliberate stages. Each one has a purpose, an owner, and a clear output — so progress is visible and surprises stay small."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={whatsappMessageHref}
              variant="outline-inverse"
              size="lg"
            >
              Ask on WhatsApp
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted dark:text-white/55">
              The shape of a project
            </p>
            <div className="mt-5 space-y-3">
              {["Scope", "Design", "Build", "Launch"].map((phase, index) => (
                <div
                  key={phase}
                  className="flex items-center gap-3 border-b border-line pb-3 text-sm last:border-0 last:pb-0 dark:border-line"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-line text-[9px] text-accent-text dark:border-line dark:text-accent-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground/80 dark:text-white/70">{phase}</span>
                  <span className="ml-auto text-[10px] text-muted/70 dark:text-white/45">
                    {index === 0
                      ? "Week 1"
                      : index === 1
                        ? "Week 1–2"
                        : index === 2
                          ? "Week 2–3"
                          : "Week 3–4"}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted dark:border-line dark:text-white/55">
              Timelines vary with scope. Your proposal shows the real dates.
            </p>
            <p className="mt-2 text-xs text-muted/70 dark:text-white/45">
              {site.location} · {site.availability}
            </p>
          </div>
        }
      />

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Stage by stage"
              title="What happens, and what we need from you."
              description="A good process removes ambiguity. Here is exactly how an engagement runs, from the first call to post-launch support."
            />
          </Reveal>

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[19px] top-0 hidden w-px bg-gradient-to-b from-accent/40 via-line to-transparent sm:block"
            />
            <ol className="space-y-5">
              {processSteps.map((step, index) => (
                <li key={step.number} className="relative sm:pl-16">
                  <span className="absolute left-0 top-6 hidden h-10 w-10 place-items-center rounded-full border border-line bg-surface font-display text-[11px] font-semibold text-accent-text sm:grid">
                    {step.number}
                  </span>
                  <Reveal delay={Math.min(index * 0.03, 0.2)}>
                    <div className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-[11px] font-semibold text-accent-text sm:hidden">
                          {step.number}
                        </span>
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">
                        {step.description}
                      </p>

                      <div className="mt-5 grid gap-3 border-t border-line pt-5 sm:grid-cols-3">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                            You provide
                          </p>
                          <p className="mt-1.5 text-[13px] leading-5 text-foreground/90">
                            {step.customerProvides}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                            We deliver
                          </p>
                          <p className="mt-1.5 text-[13px] leading-5 text-foreground/90">
                            {step.companyDelivers}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                            Communication
                          </p>
                          <p className="mt-1.5 text-[13px] leading-5 text-foreground/90">
                            {step.communication}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Our promises"
                title="What you can count on."
                description="Process only matters if it makes the experience better. These are the standards we hold ourselves to."
              />
            </Reveal>
            <div className="space-y-3">
              {promises.map((promise, index) => {
                const PromiseIcon = promise.icon;
                return (
                  <Reveal key={promise.title} delay={index * 0.05}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-background/40 p-5">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text">
                        <PromiseIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-foreground">
                          {promise.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-muted">
                          {promise.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                    A note on flexibility
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                    Every project has its own rhythm. Small sites may skip
                    nothing but move faster; larger applications may add
                    discovery or phased releases. The stages stay the same even
                    when the calendar changes.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-muted">
                  {["Scope first", "Weekly updates", "No lock-in"].map(
                    (item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/50 px-3 py-1.5"
                      >
                        <Check className="h-3 w-3 text-accent-text" aria-hidden="true" />
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Ready to start at stage one?"
        description="A 30-minute conversation is enough to understand the goal, the constraints, and whether we are the right partner."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
