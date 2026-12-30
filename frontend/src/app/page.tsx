import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeInsights } from "@/components/home/HomeInsights";
import { HomeAtmosphere } from "@/components/home/HomeAtmosphere";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { LiveBuildCard } from "@/components/ui/LiveBuildCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTASection } from "@/components/ui/CTASection";
import { WaveArt } from "@/components/ui/WaveArt";
import { JsonLd } from "@/components/ui/JsonLd";
import { getFeaturedProjects } from "@/data/portfolio";
import { liveBuilds } from "@/data/liveBuilds";
import { homepageFaqs } from "@/data/faqs";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = buildMetadata({
  title: "AI-Native Websites, Software & Automation",
  description:
    "The RAS is a founder-led technology studio designing and building AI-native websites, custom web applications, e-commerce experiences, and automation for businesses worldwide.",
  path: "/",
  keywords: [
    "technology studio",
    "AI-native websites",
    "web design and development",
    "custom web applications",
    "AI automation",
    "e-commerce development",
    "digital engineering",
    "The RAS",
  ],
});

const differentiators = [
  {
    icon: "bot" as const,
    title: "AI-first by design",
    description:
      "The automation layer is planned with the interface — not bolted on after the design is finished.",
  },
  {
    icon: "zap" as const,
    title: "Focused, senior execution",
    description:
      "A tight scope, weekly momentum, and the person doing the work on the other end of the call.",
  },
  {
    icon: "message-square" as const,
    title: "Direct communication",
    description:
      "No account-manager telephone game and no disappearing acts. One clear line to the maker.",
  },
  {
    icon: "shield-check" as const,
    title: "Ownership, not lock-in",
    description:
      "You own your code, content, and accounts. Clean handover is part of the engagement, not an upsell.",
  },
];

const assurances = [
  "Scope agreed before work starts",
  "Weekly previews and a direct line",
  "Documented handover, no lock-in",
];

export default function HomePage() {
  const featured = getFeaturedProjects();
  const [leadProject, ...otherProjects] = featured;

  return (
    <div className="relative isolate">
      <HomeAtmosphere />
      <Hero />
      <TrustBar />
      <HomeServices />
      <HomeIndustries />

      {/* Selected work */}
      <section
        id="work"
        className="relative isolate overflow-hidden border-b border-line bg-surface/70 py-24 sm:py-32 dark:border-line dark:bg-[#100a1d]"
      >
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
                  <span
                    className="h-px w-6 bg-accent dark:bg-accent-bright"
                    aria-hidden="true"
                  />
                  Selected work
                </p>
                <h2 className="mt-5 text-[36px] font-light leading-[1.01] tracking-[-0.045em] text-foreground sm:text-[52px] lg:text-[64px] dark:text-white">
                  Proof of thinking,{" "}
                  <span className="italic text-accent">
                    clearly labelled.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base dark:text-white/60">
                  Three live builds you can open right now, plus a flagship
                  rebuild in development and self-initiated concept builds.
                  Every item is clearly labelled — no borrowed logos, no
                  invented results.
                </p>
              </div>
              <ButtonLink
                href="/portfolio"
                variant="secondary"
                className="shrink-0 dark:border-white/25 dark:text-white"
              >
                View all work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.04} className="mt-12 lg:mt-16">
            <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-line">
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 dark:bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                </span>
                Live builds
              </p>
              <p className="text-xs leading-5 text-muted dark:text-white/45">
                Deployed and running — open each site in a new tab.
              </p>
            </div>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {liveBuilds.map((build, index) => (
              <Reveal
                key={build.slug}
                delay={0.05 + index * 0.05}
                className="h-full"
              >
                <LiveBuildCard build={build} index={index} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.05} className="mt-14 lg:mt-16">
            <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-line">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
                In development, live &amp; concept builds
              </p>
              <p className="text-xs leading-5 text-muted dark:text-white/45">
                The flagship rebuild, live clinic website, and self-initiated capability showcases.
              </p>
            </div>
          </Reveal>

          {leadProject ? (
            <Reveal delay={0.05} className="mt-6">
              <Link
                href={`/portfolio/${leadProject.slug}`}
                className="group grid overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-[0_40px_90px_-60px_rgba(10,8,56,0.55)] lg:grid-cols-[1.15fr_0.85fr] dark:border-line dark:bg-surface dark:hover:shadow-none"
              >
                <div className="relative flex items-center justify-center overflow-hidden border-b border-line bg-background p-4 sm:p-6 lg:border-b-0 lg:border-r lg:p-8 dark:border-line dark:bg-[#080512]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(110%_110%_at_15%_12%,rgba(122,34,245,0.10),transparent_58%),radial-gradient(80%_80%_at_100%_100%,rgba(14,165,233,0.09),transparent_60%)] dark:bg-[radial-gradient(110%_110%_at_15%_12%,rgba(122,34,245,0.30),transparent_58%),radial-gradient(80%_80%_at_100%_100%,rgba(181,125,255,0.16),transparent_60%)]"
                  />
                  <ProjectVisual
                    visual={leadProject.visual}
                    image={leadProject.image}
                    imageAlt={leadProject.imageAlt}
                    className="relative w-full shadow-[0_30px_70px_-42px_rgba(10,8,56,0.55)] transition-transform duration-700 group-hover:scale-[1.012]"
                  />
                  <span className="absolute left-4 top-4 z-10 border border-line bg-surface px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground dark:border-line dark:bg-surface dark:text-white">
                    {leadProject.type} · {leadProject.status}
                  </span>
                  <span className="absolute bottom-4 right-4 z-10 hidden items-center gap-2 border border-line bg-surface/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground shadow-sm backdrop-blur transition-all duration-300 sm:inline-flex sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 dark:border-line dark:bg-surface/95 dark:text-white">
                    View case study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent dark:text-accent-bright">
                        01 · {leadProject.category}
                      </span>
                      <span className="border border-line px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-muted dark:border-line">
                        {leadProject.year}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[28px] font-light leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[36px] dark:text-white">
                      {leadProject.name}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-muted sm:text-[15px] sm:leading-7 dark:text-white/60">
                      {leadProject.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {leadProject.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border border-line bg-background/60 px-2 py-1 text-[10px] font-medium text-muted dark:border-line dark:bg-surface-2/60 dark:text-white/55"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ul className="mt-5 space-y-2 border-t border-line pt-4 dark:border-line">
                      {leadProject.highlights.slice(0, 2).map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-[13px] leading-5 text-muted dark:text-white/55"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 bg-accent"
                            aria-hidden="true"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="inline-flex items-center gap-2 self-start border-b border-accent/50 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent dark:text-accent-bright">
                    Read the case study
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <Reveal key={project.slug} delay={0.08 + index * 0.05}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_32px_74px_-50px_rgba(10,8,56,0.5)] dark:border-line dark:bg-surface dark:hover:shadow-none"
                >
                  <div className="relative overflow-hidden border-b border-line bg-background p-3 sm:p-4 dark:border-line dark:bg-[#080512]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(100%_100%_at_20%_0%,rgba(122,34,245,0.09),transparent_60%),radial-gradient(70%_70%_at_100%_100%,rgba(14,165,233,0.09),transparent_62%)] dark:bg-[radial-gradient(100%_100%_at_20%_0%,rgba(122,34,245,0.26),transparent_60%),radial-gradient(70%_70%_at_100%_100%,rgba(181,125,255,0.14),transparent_62%)]"
                    />
                    <ProjectVisual
                      visual={project.visual}
                      image={project.image}
                      imageAlt={project.imageAlt}
                      className="relative transition-transform duration-700 group-hover:scale-[1.015]"
                    />
                    <span className="absolute left-5 top-5 z-10 border border-line bg-surface px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground dark:border-line dark:bg-surface dark:text-white">
                      {project.type}
                    </span>
                    <span className="absolute bottom-4 right-4 z-10 hidden items-center gap-1.5 border border-line bg-surface/95 px-2.5 py-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-foreground shadow-sm backdrop-blur transition-all duration-300 sm:inline-flex sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 dark:border-line dark:bg-surface/95 dark:text-white">
                      View
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent dark:text-accent-bright">
                        {project.category} · {project.year}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted transition-colors group-hover:text-accent dark:text-white/45 dark:group-hover:text-accent-bright"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-[23px] font-light leading-[1.15] tracking-[-0.03em] text-foreground dark:text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-6 text-muted dark:text-white/55">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-line bg-background/60 px-2 py-1 text-[10px] font-medium text-muted dark:border-line dark:bg-surface-2/60 dark:text-white/55"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="mt-5 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground dark:border-line dark:text-white/80">
                      View case study
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-6 text-xs leading-5 text-muted dark:text-white/45">
              <span className="font-semibold text-foreground dark:text-white/75">
                Note:
              </span>{" "}
              Concept builds are self-initiated capability showcases, not client
              work.
            </p>
          </Reveal>
        </Container>
      </section>

      <HomeProcess />

      {/* Studio */}
      <section className="relative border-b border-line bg-background py-24 sm:py-32 dark:border-line dark:bg-background">
        <Container>
          <div className="relative isolate overflow-clip border border-white/10 bg-[#080614] text-white dark:border-line dark:bg-[#080512]">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 overflow-hidden"
            >
              <WaveArt
                variant="dark"
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="object-cover object-[72%_42%] opacity-55 transition-transform duration-[2000ms] ease-out sm:opacity-65"
              />
              <div className="absolute inset-0 bg-[linear-gradient(112deg,rgba(8,6,20,0.97)_0%,rgba(8,6,20,0.92)_34%,rgba(8,6,20,0.66)_64%,rgba(8,6,20,0.42)_100%)] dark:bg-[linear-gradient(112deg,rgba(8,5,18,0.97)_0%,rgba(8,5,18,0.92)_34%,rgba(8,5,18,0.66)_64%,rgba(8,5,18,0.42)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#080614] via-[#080614]/55 to-transparent dark:from-[#080512] dark:via-[#080512]/55" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c4b5fd]/50 to-transparent dark:via-accent-bright/60" />
            </div>

            <div className="p-6 sm:p-10 lg:p-16">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <Reveal>
                  <div className="lg:sticky lg:top-28">
                    <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c7b5ff] dark:text-accent-bright">
                      <span
                        className="h-px w-6 bg-[#c7b5ff] dark:bg-accent-bright"
                        aria-hidden="true"
                      />
                      The studio
                    </p>
                    <h2 className="mt-5 text-[34px] font-light leading-[1.02] tracking-[-0.04em] text-white sm:text-[46px] lg:text-[52px]">
                      Small by design.
                      <span className="mt-1 block italic text-[#c7b5ff] dark:text-accent">
                        Senior from first call to handover.
                      </span>
                    </h2>
                    <p className="mt-5 max-w-md text-[15px] leading-7 text-white/65 sm:text-base">
                      The RAS is a founder-led studio in Mumbai, working with
                      businesses worldwide. Every engagement is shaped around
                      the outcome, not a template — and the person you speak to
                      is the person doing the work.
                    </p>

                    <div className="mt-8 border-l-2 border-[#a78bfa] pl-5 dark:border-accent">
                      <p className="text-[18px] font-light italic leading-7 tracking-[-0.02em] text-[#e6ddff] dark:text-[#e0ccff]">
                        “If it does not help the business capture, qualify, or
                        convert, it does not ship.”
                      </p>
                      <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">
                        The operating principle
                      </p>
                    </div>

                    <ButtonLink
                      href="/about"
                      variant="inverse"
                      className="btn-cut mt-8 h-12 px-6 tracking-[0.16em]"
                    >
                      More about The RAS
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </Reveal>

                <div className="grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2">
                  {differentiators.map((item, index) => (
                    <Reveal
                      key={item.title}
                      delay={index * 0.05}
                      className="h-full bg-[#0a0718]/80 backdrop-blur-sm dark:bg-[#130c22]/80"
                    >
                      <div className="group relative flex h-full flex-col overflow-hidden p-6 transition-colors hover:bg-[#0f0b22]/85 sm:p-7 dark:hover:bg-[#191029]/85">
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#c7b5ff] transition-transform duration-500 group-hover:scale-x-100 dark:bg-accent"
                        />
                        <div className="relative flex items-center justify-between gap-3">
                          <span className="font-display text-[11px] font-medium tabular-nums tracking-[0.24em] text-[#c7b5ff] dark:text-accent-bright">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="grid h-9 w-9 place-items-center border border-white/15 text-white/80 transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/10 group-hover:text-white">
                            <Icon name={item.icon} className="h-4 w-4" />
                          </span>
                        </div>
                        <h3 className="relative mt-8 text-[19px] font-normal leading-[1.2] tracking-[-0.02em] text-white sm:text-[20px]">
                          {item.title}
                        </h3>
                        <p className="relative mt-2.5 text-[13px] leading-6 text-white/55">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="mt-12 grid gap-3 border-t border-white/12 pt-6 sm:grid-cols-3 sm:gap-6">
                {assurances.map((item) => (
                  <p
                    key={item}
                    className="flex items-start gap-2.5 text-[12px] leading-5 text-white/60"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c7b5ff] dark:text-accent-bright"
                      aria-hidden="true"
                    />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <HomeInsights />

      {/* FAQ */}
      <section
        id="faq"
        className="relative isolate scroll-mt-32 overflow-clip border-b border-line bg-background py-24 sm:py-32 dark:border-line dark:bg-background"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
                <span
                  className="h-px w-6 bg-accent dark:bg-accent-bright"
                  aria-hidden="true"
                />
                Questions
              </p>
              <h2 className="mt-5 text-[34px] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[46px] lg:text-[52px] dark:text-white">
                Answers before{" "}
                <span className="italic text-accent">
                  you ask.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-7 text-muted dark:text-white/60">
                Straight answers on scope, timing, ownership, and how
                engagements work. If something is missing, ask directly.
              </p>
              <ButtonLink
                href="/contact"
                variant="secondary"
                className="mt-8 dark:border-white/25 dark:text-white"
              >
                Ask a question
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <FAQAccordion
              faqs={homepageFaqs}
              className="border-line dark:divide-line dark:border-line"
            />
          </div>
        </Container>
      </section>

      <CTASection
        variant="dark"
        eyebrow="Start a conversation"
        title="Tell us what you are trying to build."
        description="We will reply with a clear view of next steps, scope, and timing — no sales theatre. If we are not the right fit, we will say so."
        primaryLabel="Start a conversation"
        secondaryLabel="Talk on WhatsApp"
      />

      <JsonLd data={faqSchema(homepageFaqs)} />
    </div>
  );
}
