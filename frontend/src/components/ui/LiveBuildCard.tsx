import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import type { LiveBuild } from "@/data/liveBuilds";
import { cn } from "@/lib/utils";

export function LiveBuildCard({
  build,
  index,
  className,
}: {
  build: LiveBuild;
  index: number;
  className?: string;
}) {
  return (
    <a
      href={build.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${build.name} — ${build.status} at ${build.domain} (opens in a new tab)`}
      className={cn(
        "group relative flex h-full w-full min-w-0 flex-col overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_36px_80px_-54px_rgba(10,8,56,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-line dark:bg-surface dark:hover:shadow-none",
        className,
      )}
    >
      {/* Browser chrome */}
      <div className="flex min-w-0 items-center gap-2.5 border-b border-line bg-background/80 px-3.5 py-2.5 dark:border-line dark:bg-[#0b0718]">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-foreground/15 dark:bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15 dark:bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15 dark:bg-white/15" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 border border-line bg-surface px-2.5 py-1 text-[10px] font-medium text-muted dark:border-white/10 dark:bg-white/[0.04] dark:text-white/55">
          <Lock
            className="h-2.5 w-2.5 shrink-0 text-accent/80 dark:text-accent-bright/80"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="truncate">{build.domain}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 border border-emerald-600/20 bg-emerald-500/10 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 dark:bg-emerald-400" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          </span>
          {build.status}
        </span>
      </div>

      {/* Live site screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1026]">
        <Image
          src={build.image}
          alt={build.imageAlt}
          fill
          sizes="(min-width: 1024px) 392px, 100vw"
          className="object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.14)_0%,transparent_26%,transparent_68%,rgba(6,10,34,0.46)_100%)]"
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 border border-white/20 bg-[#0a0824]/65 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
          <span className="font-display tabular-nums text-white/70">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-white/25" aria-hidden="true" />
          {build.sector}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent dark:text-accent-bright">
          {build.category} · {build.year}
        </p>

        <h3 className="mt-3 text-[22px] font-light leading-[1.15] tracking-[-0.03em] text-foreground transition-colors duration-300 group-hover:text-accent dark:text-white dark:group-hover:text-accent-bright">
          {build.name}
        </h3>
        <p className="mt-2.5 text-[13px] leading-6 text-muted dark:text-white/55">
          {build.summary}
        </p>

        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {build.tags.map((tag) => (
            <span
              key={tag}
              className="border border-line bg-background/70 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-muted transition-colors group-hover:border-accent/30 group-hover:text-foreground dark:border-white/10 dark:bg-white/[0.03] dark:text-white/50 dark:group-hover:text-white/75"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4 dark:border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors group-hover:text-accent dark:text-white dark:group-hover:text-accent-bright">
            Open {build.status === "Live demo" ? "live demo" : "live site"}
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
          <span
            aria-hidden="true"
            className="h-px w-10 bg-line-strong transition-all duration-500 group-hover:w-16 group-hover:bg-accent dark:bg-white/20"
          />
        </div>
      </div>
    </a>
  );
}
