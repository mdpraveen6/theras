import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Container";
import { ProjectVisual } from "@/components/ui/ProjectVisualLegacy";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group card-hover relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 p-2.5",
        className,
      )}
    >
      <ProjectVisual
        visual={project.visual}
        image={project.image}
        imageAlt={project.imageAlt}
      />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            {project.category} · {project.year}
          </span>
          <Badge tone={project.type === "Concept" ? "neutral" : "accent"}>
            {project.type === "Concept" ? "Concept" : "In-house"}
          </Badge>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-background/50 px-2 py-1 text-[10px] font-medium text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-text after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            View case study
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} — ${
                project.status === "Live demo" ? "live demo" : "live site"
              } (opens in a new tab)`}
              className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:text-accent-text"
            >
              {project.status === "Live demo" ? "Live demo" : "Live site"}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
