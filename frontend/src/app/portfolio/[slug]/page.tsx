import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Check, Info, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Badge } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { projects, getProject } from "@/data/portfolio";
import { services } from "@/data/services";
import { projectSchema, breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type ProjectPageProps = PageProps<"/portfolio/[slug]">;

// The page shell is fully derived from the slug, so let this route render
// per navigation instead of tying a prefetched App Shell to one URL.
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return buildMetadata({
    title: project.name,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    keywords: [project.name, project.category, ...project.tech],
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const related = projects
    .filter(
      (item) =>
        item.slug !== project.slug &&
        (item.category === project.category ||
          item.services.some((service) => project.services.includes(service))),
    )
    .slice(0, 2);

  const projectServices = services.filter((service) =>
    project.services.includes(service.slug),
  );

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    { name: project.name, href: `/portfolio/${project.slug}` },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Case study · ${project.category}`}
        title={
          <>
            {project.name.split(" — ")[0]}{" "}
            <span className="text-gradient">
              {project.name.includes(" — ")
                ? `— ${project.name.split(" — ")[1]}`
                : ""}
            </span>
          </>
        }
        description={project.summary}
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Start a similar project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            {project.liveUrl ? (
              <ButtonLink
                href={project.liveUrl}
                external
                variant="outline-inverse"
                size="lg"
              >
                {project.status === "Live demo"
                  ? "Open live demo"
                  : "Open live site"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null}
            <ButtonLink
              href="/portfolio"
              variant="outline-inverse"
              size="lg"
            >
              All work
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={project.type === "Concept" ? "neutral" : "accent"}>
                {project.type === "Concept" ? "Concept build" : "In-house build"}
              </Badge>
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted dark:text-white/55">
                {project.status}
              </span>
            </div>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3.5 dark:border-line">
                <dt className="text-muted dark:text-white/55">Category</dt>
                <dd className="font-medium text-foreground dark:text-white">{project.category}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3.5 dark:border-line">
                <dt className="text-muted dark:text-white/55">Year</dt>
                <dd className="font-medium text-foreground dark:text-white">{project.year}</dd>
              </div>
              <div className="border-b border-line pb-3.5 dark:border-line">
                <dt className="text-muted dark:text-white/55">Services</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {projectServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="rounded-md border border-line bg-background/60 px-2 py-1 text-[10px] text-muted transition-colors hover:border-accent/40 hover:text-foreground dark:border-line dark:bg-surface-2/60 dark:text-white/70 dark:hover:border-accent-text/40 dark:hover:text-white"
                    >
                      {service.shortName}
                    </Link>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-muted dark:text-white/55">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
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
                eyebrow="Overview"
                title={project.tagline}
                description={project.description}
              />
              {project.type === "Concept" ? (
                <div className="mt-6 flex gap-3 rounded-xl border border-brand/20 bg-brand-soft/60 p-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-accent-text" aria-hidden="true" />
                  <p className="text-xs leading-5 text-foreground/80">
                    This is a self-initiated concept build, not a paid client
                    engagement. It demonstrates our design and engineering
                    capability. No client results are claimed.
                  </p>
                </div>
              ) : null}
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-2xl border border-line bg-surface/60 p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                  The challenge
                </p>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.challenge}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/30 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                The approach
              </p>
              <ol className="mt-5 space-y-4">
                {project.approach.map((item, index) => (
                  <li key={item} className="flex gap-3.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-background/60 font-display text-[10px] font-semibold text-accent-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-0.5 text-sm leading-6 text-foreground/90">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                The build
              </p>
              <ul className="mt-5 space-y-3">
                {project.build.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line pb-3 text-sm leading-6 text-foreground/90 last:border-0 last:pb-0"
                  >
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 rounded-2xl border border-line bg-background/40 p-6 sm:p-8">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {project.type === "Concept" ? "What it demonstrates" : "What's inside"}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-surface/50 px-4 py-3 text-[13px] leading-5 text-foreground/90"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Stack"
              title="Tools chosen for the job."
              description="No stack for its own sake. These are the tools this build uses."
            />
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-surface/60 px-4 py-2 text-sm font-medium text-foreground/90"
                >
                  {tech}
                </span>
              ))}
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
                  eyebrow="Keep exploring"
                  title="Related projects."
                  description="More examples of how the same capabilities come together."
                />
                <ButtonLink href="/portfolio" variant="secondary" className="shrink-0">
                  All work
                </ButtonLink>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.05}>
                  <ProjectCard project={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTASection
        title="Have a similar challenge?"
        description="Tell us what you are trying to build. We will map the scope, the AI layer, and the delivery timeline with you."
      />

      <JsonLd
        data={[projectSchema(project), breadcrumbSchema(crumbs)]}
      />
    </>
  );
}
