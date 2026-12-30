import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  index,
  className,
}: {
  service: Service;
  index: number;
  className?: string;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group card-hover relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 p-5 sm:p-6",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-brand/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-0"
      />
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-background/70 text-accent-text transition-colors group-hover:border-accent/40">
          <Icon name={service.icon} className="h-5 w-5" />
        </span>
        <span className="font-display text-xs font-semibold text-muted/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
        {service.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">
        {service.summary}
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-text">
        Explore service
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
