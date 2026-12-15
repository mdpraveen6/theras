"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectCategories, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function PortfolioExplorer() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>(
    "All",
  );

  const filtered =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-[13px] font-medium transition-colors",
                active
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-foreground",
              )}
            >
              {item}
              {item !== "All" ? (
                <span
                  className={cn(
                    "ml-1.5 text-[10px]",
                    active ? "text-white/70" : "text-muted/60",
                  )}
                >
                  {projects.filter((project) => project.category === item).length}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-muted" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {category !== "All" ? ` in ${category}` : ""}.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
