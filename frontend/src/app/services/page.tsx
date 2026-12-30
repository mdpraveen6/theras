import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow, Badge } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Icon } from "@/components/ui/Icon";
import { FAQSection } from "@/components/ui/FAQSection";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  packages,
  packageComparison,
  services,
} from "@/data/services";
import { homepageFaqs } from "@/data/faqs";
import { site, whatsappMessageHref } from "@/data/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "AI-powered websites, chatbots and automation, e-commerce, SEO and performance, custom web applications, and ongoing support from The RAS.",
  path: "/services",
  keywords: [
    "web design services",
    "AI automation services",
    "e-commerce development",
    "custom web applications",
    "SEO performance",
    "website maintenance",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Design, engineering, and{" "}
            <span className="text-gradient">automation</span> under one roof.
          </>
        }
        description="Six focused capabilities that cover the full journey: look credible, get found, convert visitors, and keep the system running after launch."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Get a free quote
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
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted dark:text-white/55">
              At a glance
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4 dark:border-line">
                <dt className="text-muted dark:text-white/55">Capabilities</dt>
                <dd className="font-medium text-foreground dark:text-white">6 focused services</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4 dark:border-line">
                <dt className="text-muted dark:text-white/55">Typical delivery</dt>
                <dd className="font-medium text-foreground dark:text-white">{site.typicalDelivery}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4 dark:border-line">
                <dt className="text-muted dark:text-white/55">Engagements</dt>
                <dd className="font-medium text-foreground dark:text-white">Starter · Growth · Custom</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted dark:text-white/55">Pricing</dt>
                <dd className="font-medium text-foreground dark:text-white">Quoted from scope</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted dark:border-line dark:text-white/55">
              {site.location} · {site.availability}
            </p>
          </div>
        }
      />

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Start with the outcome. We will choose the tools."
              description="Whether you need a sharper website, a working AI agent, a storefront, or a custom tool, the engagement starts with your business goal."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.04}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Explore"
              title="What each service includes."
              description="The detail matters. Here is the practical shape of each engagement — adapt it to your scope during discovery."
            />
          </Reveal>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {services.map((service, index) => (
              <div
                key={service.slug}
                id={service.slug}
                className="grid gap-6 py-10 lg:grid-cols-[0.42fr_1fr_0.72fr] lg:gap-10"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-accent-text">
                      <Icon name={service.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-display text-xs font-semibold text-muted/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-accent-text">{service.tagline}</p>
                </div>

                <div>
                  <p className="text-sm leading-7 text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {service.included.slice(0, 6).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-5 text-foreground/90"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-line bg-background/40 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Ideal for
                  </p>
                  <p className="mt-2 text-[13px] leading-6 text-foreground/90">
                    {service.idealFor}
                  </p>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Timeline
                  </p>
                  <p className="mt-2 text-[13px] leading-6 text-foreground/90">
                    {service.timeline}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-text hover:underline"
                  >
                    Explore {service.shortName}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="packages" className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Engagements"
                title="A package shape, not a made-up price tag."
                description="Every scope is different. These tiers show how we usually structure work; the final quote follows a short discovery call."
              />
              <Badge tone="accent" className="shrink-0">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Quoted from scope
              </Badge>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.05}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-6",
                    pkg.featured
                      ? "border-brand/40 bg-brand-soft/40 shadow-[0_30px_80px_-50px_var(--glow)]"
                      : "border-line bg-surface/60",
                  )}
                >
                  {pkg.featured ? (
                    <span className="absolute right-5 top-5 rounded-full bg-brand px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white">
                      Most popular
                    </span>
                  ) : null}
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {pkg.positioning}
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-[13px] leading-5 text-foreground/90"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-muted">
                    {pkg.idealFor}
                  </p>
                  <ButtonLink
                    href={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    variant={pkg.featured ? "primary" : "secondary"}
                    className="mt-5 w-full"
                  >
                    Request a quote
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-line">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Comparison of Starter, Growth, and Custom engagement tiers
                  </caption>
                  <thead>
                    <tr className="border-b border-line bg-surface/70">
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Feature
                      </th>
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Starter
                      </th>
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                        Growth
                      </th>
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Custom
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {packageComparison.map((row) => (
                      <tr key={row.feature} className="bg-surface/30">
                        <th scope="row" className="px-5 py-4 text-[13px] font-medium text-foreground">
                          {row.feature}
                        </th>
                        <td className="px-5 py-4 text-[13px] text-muted">{row.starter}</td>
                        <td className="px-5 py-4 text-[13px] font-medium text-foreground">
                          {row.growth}
                        </td>
                        <td className="px-5 py-4 text-[13px] text-muted">{row.custom}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-4 text-xs leading-5 text-muted">
              Prices are not published because scope, integrations, and content
              needs vary. You will receive a written estimate before any work
              begins.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-16">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <Eyebrow>Keep it running</Eyebrow>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Launch is the beginning, not the finish line.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                Maintenance plans cover updates, monitoring, content changes,
                and improvements. Or take a clean handover and manage it
                yourself — both are valid.
              </p>
            </div>
            <ButtonLink href="/services/maintenance-support" variant="secondary">
              Explore support
            </ButtonLink>
          </div>
        </Container>
      </section>

      <FAQSection faqs={homepageFaqs} />

      <CTASection
        title="Tell us what you need to build."
        description="Share the goal, the constraints, and what success looks like. We will respond with an honest recommendation — even if that recommendation is not us."
      />

      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          faqSchema(homepageFaqs),
        ]}
      />
    </>
  );
}
