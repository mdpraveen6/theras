import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-text",
        className,
      )}
    >
      <span className="h-px w-6 bg-accent-text" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "warm";
  className?: string;
}) {
  const tones = {
    neutral: "border-line bg-surface/70 text-muted",
    accent: "border-accent/30 bg-accent-soft text-accent-text",
    warm: "border-brand/30 bg-brand-soft text-brand dark:text-accent-text",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-none border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
