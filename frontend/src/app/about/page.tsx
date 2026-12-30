import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { principles, techGroups, values } from "@/data/about";
import { site } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "The RAS is a founder-led, AI-powered web agency in Mumbai, building websites, automation, and full-stack products for founders and growing teams worldwide.",
  path: "/about",
  keywords: [
    "about The RAS",
    "AI web agency Mumbai",
    "founder-led web studio",
    "Rishi Mishra",
    "web development India",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About The RAS"
        title={
          <>
            A small studio with a{" "}
            <span className="text-gradient">systems mindset.</span>
          </>
        }
        description="We do not just design pages. We build the website, the automation, and the logic behind it as one system — then hand it over cleanly."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/portfolio"
              variant="outline-inverse"
              size="lg"
            >
              See our work
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#7a22f5] to-[#b57dff] font-display text-sm font-bold text-white">
                RM
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground dark:text-white">
                  {site.founder.name}
                </p>
                <p className="text-xs text-muted dark:text-white/55">
                  {site.founder.role} · The RAS
                </p>
              </div>
            </div>
            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3.5 dark:border-line">
                <dt className="text-muted dark:text-white/55">Founded</dt>
                <dd className="font-medium text-foreground dark:text-white">{site.foundedYear}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3.5 dark:border-line">
                <dt className="text-muted dark:text-white/55">Based in</dt>
                <dd className="font-medium text-foreground dark:text-white">{site.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted dark:text-white/55">Working with</dt>
                <dd className="text-right font-medium text-foreground dark:text-white">
                  Clients worldwide
                </dd>
              </div>
            </dl>
            <a
              href={site.founder.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-xs font-medium text-accent-text transition-colors hover:text-accent-hover dark:border-line dark:text-accent-text dark:hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              Connect on LinkedIn
            </a>
          </div>
        }
      />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <Eyebrow>The story</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl">
                Most websites are brochures. We build systems.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="space-y-5 text-base leading-8 text-muted">
                <p>
                  The RAS began in {site.foundedYear} with a simple observation:
                  most business websites look fine, say the right things, and
                  then do very little. No lead capture. No follow-up. No system
                  behind the pixels.
                </p>
                <p>
                  We started building the opposite — websites where design,
                  engineering, and automation are planned together. The result is
                  a site that does a job: capture, qualify, book, and follow up
                  while the business gets on with its work.
                </p>
                <p>
                  Today The RAS is a founder-led studio based in{" "}
                  {site.location.replace(", India", "")}, working with founders,
                  coaches, and growing teams internationally. We stay small on
                  purpose: fewer projects, direct communication, and work we can
                  stand behind.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-text">
                  Our mission
                </p>
                <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
                  Make AI-powered conversion systems practical for small teams,
                  not just enterprises with big budgets.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-brand/20 bg-brand-soft/50 p-6 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand dark:text-accent-text">
                  Our vision
                </p>
                <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
                  A web where every small business has a site that works as hard
                  as the people behind it.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we value"
              title="Four principles we do not trade away."
              description="These are not poster values. They show up in scope decisions, handover, and how we communicate when things get difficult."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-background/40 p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-accent-text">
                    <Icon name={value.icon} className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="The founder"
                title="Direct access, by design."
                description="You will not be passed to an account manager. The person who scopes the work is involved in building it."
              />
            </Reveal>
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#7a22f5] to-[#b57dff] font-display text-lg font-bold text-white">
                    RM
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {site.founder.name}
                    </h3>
                    <p className="mt-1 text-sm text-accent-text">
                      {site.founder.role} · The RAS
                    </p>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      Rishi founded The RAS in {site.foundedYear} and works
                      across strategy, design, and full-stack delivery. If you
                      start a project, he is the person you will speak to from
                      the first call through launch.
                    </p>
                    <a
                      href={site.founder.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-text hover:underline"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      View LinkedIn profile
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="How we think"
                title="Working principles."
                description="A few rules that keep the work honest, fast, and maintainable."
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-line bg-background/40 p-5">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-accent-text" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-foreground">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-6 text-muted">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Tools of the trade"
              title="A modern stack, used with judgement."
              description="We pick tools that are proven, maintainable, and appropriate to the problem — not whatever is trending."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {techGroups.map((group, index) => (
              <Reveal key={group.label} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-surface/60 p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                    {group.label}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[13px] text-foreground/90"
                      >
                        <span
                          className="h-1 w-1 rounded-full bg-accent-text/70"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Let’s build something you are proud to send."
        description="If you want a thoughtful partner rather than a volume agency, we should talk. Bring the goal and the constraints — we will bring the plan."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
