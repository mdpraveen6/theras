import { ArrowRight, Check } from "lucide-react";
import type { ProcessStep } from "@/types";

export function ProcessCard({
  step,
  index,
}: {
  step: ProcessStep;
  index: number;
}) {
  return (
    <div className="group relative rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-display text-xs font-semibold tracking-[0.18em] text-accent-text">
          {step.number}
        </span>
        {index < 3 ? (
          <ArrowRight
            className="hidden h-4 w-4 text-muted/40 transition-colors group-hover:text-accent-text lg:block"
            aria-hidden="true"
          />
        ) : (
          <Check className="hidden h-4 w-4 text-muted/40 transition-colors group-hover:text-accent-text lg:block" aria-hidden="true" />
        )}
      </div>
      <h3 className="mt-4 text-base font-semibold text-foreground">
        {step.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
    </div>
  );
}
