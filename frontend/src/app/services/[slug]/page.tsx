import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FAQSection } from "@/components/ui/FAQSection";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { services, getService } from "@/data/services";
import { projects } from "@/data/portfolio";
import { whatsappMessageHref } from "@/data/site";
import { processSteps } from "@/data/process";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type ServicePageProps = PageProps<"/services/[slug]">;

// The page shell is fully derived from the slug, so let this route render
// per navigation instead of tying a prefetched App Shell to one URL.
export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: "Service not found",
    };
  }

  return buildMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.name, service.shortName, ...service.tech],
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const related = projects.filter((project) =>
    service.relatedProjects.includes(project.slug),
  );

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.name, href: `/services/${service.slug}` },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Service · ${service.shortName}`}
        title={
          <>
            {service.name.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gradient">
              {service.name.split(" ").slice(-1)}
            </span>
          </>
        }
        description={
          <>
            {service.tagline} {service.summary}
          </>
        }
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              size="lg"
            >
              Get a quote for this
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={whatsappMessageHref}
              external
              variant="outline-inverse"
              size="lg"
            >
              Ask a question
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-background/60 text-accent-text dark:border-line dark:bg-surface-2/60 dark:text-accent-text">
                <Icon name={service.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted dark:text-white/55">
                  At a glance
                </p>
                <p className="text-sm font-medium text-foreground dark:text-white">
                  {service.shortName}
                </p>
              </div>
            </div>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-line pb-4 dark:border-line">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/80 dark:text-white/45">
                  Ideal for
                </dt>
                <dd className="mt-1.5 leading-6 text-foreground/80 dark:text-white/70">
                  {service.idealFor}
                </dd>
              </div>
              <div className="border-b border-line pb-4 dark:border-line">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/80 dark:text-white/45">
                  Typical timeline
                </dt>
                <dd className="mt-1.5 leading-6 text-foreground/80 dark:text-white/70">
                  {service.timeline}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/80 dark:text-white/45">
                  Tools
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {service.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-background/60 px-2 py-1 text-[10px] text-muted dark:border-line dark:bg-surface-2/60 dark:text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="The problem"
                title="What usually gets in the way."
                description="Most teams do not need more noise. They need a clearer path from visitor to conversation."
              />
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {service.problems.map((problem, index) => (
                <Reveal key={problem} delay={index * 0.05}>
                  <div className="flex h-full gap-3 rounded-xl border border-line bg-surface/60 p-4">
                    <span className="mt-0.5 font-display text-xs font-semibold text-accent-text">
                      0{index + 1}
                    </span>
                    <p className="text-sm leading-6 text-foreground/90">
                      {problem}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="The solution"
                title="What we actually build."
                description={service.description}
              />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.included.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-line bg-background/40 px-3.5 py-3 text-[13px] leading-5 text-foreground/90"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-line bg-background/50 p-6">
                <Eyebrow>Capabilities</Eyebrow>
                <ul className="mt-5 space-y-3">
                  {service.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-2.5 border-b border-line pb-3 text-sm leading-6 text-foreground/90 last:border-0 last:pb-0"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text" />
                      {capability}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 rounded-2xl border border-brand/20 bg-brand-soft/50 p-6">
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand dark:text-accent-text">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  What you receive
                </p>
                <ul className="mt-4 grid gap-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] leading-5 text-foreground/90"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand dark:text-accent-text"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How we deliver"
              title="A calm, visible build process."
              description="The full engagement is outlined on our process page. Here is the short version."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.slice(0, 4).map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-surface/60 p-5">
                  <span className="font-display text-xs font-semibold tracking-[0.18em] text-accent-text">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/process" variant="secondary">
                See the full process
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Start a conversation
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {related.length ? (
        <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
          <Container>
            <Reveal>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  eyebrow="Related work"
                  title="See the thinking in practice."
                  description="Concept builds and in-house projects that use this capability."
                />
                <ButtonLink href="/portfolio" variant="secondary" className="shrink-0">
                  All work
                </ButtonLink>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {related.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.05}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FAQSection
        faqs={service.faqs}
        eyebrow="Service FAQ"
        title={`Questions about ${service.shortName.toLowerCase()}.`}
        description="Specific questions, direct answers. If yours is not here, send it over."
      />

      <CTASection
        title={`Ready to talk about ${service.shortName.toLowerCase()}?`}
        description="Tell us about the goal and constraints. We will reply with next steps, a scope, and a timeline — no obligation."
        primaryHref={`/contact?service=${encodeURIComponent(service.name)}`}
      />

      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema(crumbs),
          faqSchema(service.faqs),
        ]}
      />
    </>
  );
}
