import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container, Eyebrow } from "@/components/ui/Container";
import { WaveArt } from "@/components/ui/WaveArt";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumbs?: { name: string; href?: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
  className,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-line bg-surface text-foreground dark:border-line dark:bg-background dark:text-white",
        compact
          ? "pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pt-40"
          : "pb-20 pt-36 sm:pb-24 sm:pt-40 lg:pt-44",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        {/* Brand wave artwork */}
        <div className="absolute inset-0 dark:hidden">
          <WaveArt
            variant="hero"
            preload
            sizes="100vw"
            className="object-cover object-[74%_42%] opacity-95"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.94)_28%,rgba(255,255,255,0.6)_54%,rgba(255,255,255,0.06)_84%,rgba(255,255,255,0)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        </div>
        <div className="absolute inset-0 hidden dark:block">
          <WaveArt
            variant="dark"
            sizes="100vw"
            className="object-cover object-[72%_42%] opacity-65"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0614_0%,rgba(10,6,20,0.93)_30%,rgba(10,6,20,0.58)_56%,rgba(10,6,20,0.24)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0614] to-transparent" />
        </div>

        {/* Violet washes + grain, matching the homepage palette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(122,34,245,0.09),transparent_52%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(122,34,245,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(122,34,245,0.07),transparent_52%)] dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(181,125,255,0.14),transparent_55%)]" />
        <div className="home-canvas-grain absolute inset-0" />
      </div>

      <Container>
        {breadcrumbs?.length ? (
          <Breadcrumbs
            items={breadcrumbs}
            className="mb-8 text-muted [&_a:hover]:text-foreground [&_span[aria-current]]:text-foreground/80 dark:text-white/55 dark:[&_a:hover]:text-white dark:[&_span[aria-current]]:text-white/80"
          />
        ) : null}

        <div
          className={cn(
            "grid items-end gap-10",
            aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:gap-16" : "",
          )}
        >
          <div className="max-w-3xl">
            <Eyebrow className="mb-5 !text-accent [&>span]:bg-accent dark:!text-accent-text dark:[&>span]:bg-accent-text">
              {eyebrow}
            </Eyebrow>
            <h1 className="text-balance text-[36px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[58px]">
              {title}
            </h1>
            <div className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 dark:text-white/70">
              {description}
            </div>
            {actions ? (
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                {actions}
              </div>
            ) : null}
          </div>

          {aside ? <div className="min-w-0">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
