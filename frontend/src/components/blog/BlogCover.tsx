import Image from "next/image";
import { cn } from "@/lib/utils";

const coverPositions: Record<string, string> = {
  "AI Automation": "50% 50%",
  "Web Strategy": "56% 38%",
  Engineering: "50% 50%",
};

const fallbackPosition = "50% 50%";

export function BlogCover({
  category,
  title,
  image,
  imageAlt,
  className,
  compact = false,
}: {
  category: string;
  title: string;
  image: string;
  imageAlt: string;
  className?: string;
  compact?: boolean;
}) {
  const position = coverPositions[category] ?? fallbackPosition;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-[#0b1030] dark:border-line",
        compact ? "aspect-[16/9]" : "aspect-[16/10]",
        className,
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        style={{ objectPosition: position }}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,30,0.46)_0%,rgba(7,9,30,0.08)_34%,rgba(7,9,30,0.14)_54%,rgba(7,9,30,0.86)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent"
      />

      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/25 bg-[#0a0824]/45 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {category}
          </span>
          <span className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-white/70">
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
              "max-w-[92%] text-balance font-display font-normal leading-snug text-white [text-shadow:0_1px_18px_rgba(7,9,30,0.45)]",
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
