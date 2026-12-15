import { WaveArt } from "@/components/ui/WaveArt";
import { cn } from "@/lib/utils";

const coverMap: Record<string, { position: string; tint: string }> = {
  "AI Automation": {
    position: "object-[22%_36%]",
    tint: "bg-[#0e7490]/35",
  },
  "Web Strategy": {
    position: "object-[80%_30%]",
    tint: "bg-[#6d28d9]/35",
  },
  Engineering: {
    position: "object-[48%_74%]",
    tint: "bg-[#1d4ed8]/35",
  },
};

const fallbackCover = {
  position: "object-[32%_50%]",
  tint: "bg-[#6d28d9]/30",
};

export function BlogCover({
  category,
  title,
  className,
  compact = false,
}: {
  category: string;
  title: string;
  className?: string;
  compact?: boolean;
}) {
  const cover = coverMap[category] ?? fallbackCover;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-[#0b1030] dark:border-white/10",
        compact ? "aspect-[16/9]" : "aspect-[16/10]",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <WaveArt
          variant="card"
          sizes="(min-width: 1024px) 560px, 100vw"
          className={cn(cover.position, "opacity-95")}
        />
        <div
          className={cn(
            "absolute inset-0 mix-blend-soft-light",
            cover.tint,
          )}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,30,0.2)_0%,rgba(7,9,30,0.12)_38%,rgba(7,9,30,0.76)_100%)]" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
      </div>

      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {category}
          </span>
          <span className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-white/65">
            The RAS · Insights
          </span>
        </div>

        <div>
          <div
            aria-hidden="true"
            className="mb-3 flex items-center gap-1.5"
          >
            <span className="h-px w-8 bg-cyan-200/80" />
            <span className="h-px w-4 bg-white/40" />
            <span className="h-px w-2 bg-white/25" />
          </div>
          <p
            className={cn(
              "max-w-[92%] text-balance font-display font-normal leading-snug text-white",
              compact ? "text-sm" : "text-lg sm:text-xl",
            )}
          >
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}
