import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WaveArt } from "@/components/ui/WaveArt";
import { emailHref, site, whatsappMessageHref } from "@/data/site";

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  eyebrow = "Start a project",
  title = "Ready to build something that works?",
  description = "Tell us what you are trying to achieve. We will reply with honest next steps, a clear scope, and a timeline you can plan around.",
  primaryLabel = "Get a free quote",
  primaryHref = "/contact",
  secondaryLabel = "Talk on WhatsApp",
  secondaryHref = whatsappMessageHref,
}: CTASectionProps) {
  return (
    <section className="relative py-20 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[28px] border border-line bg-surface px-6 py-14 text-foreground shadow-[0_40px_100px_-70px_rgba(8,13,26,0.5)] sm:px-12 sm:py-16 lg:px-16 dark:border-line dark:bg-surface dark:text-white dark:shadow-none">
          <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 dark:hidden">
              <WaveArt
                variant="hero"
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover object-[78%_45%] opacity-95"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.94)_30%,rgba(255,255,255,0.58)_55%,rgba(255,255,255,0.06)_86%,rgba(255,255,255,0)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(90%_120%_at_0%_100%,rgba(122,34,245,0.07),transparent_60%)]" />
            </div>
            <div className="absolute inset-0 hidden dark:block">
              <WaveArt
                variant="dark"
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover object-[76%_45%] opacity-65"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#130c22_0%,rgba(19,12,34,0.94)_32%,rgba(19,12,34,0.58)_58%,rgba(19,12,34,0.28)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(90%_120%_at_100%_0%,rgba(122,34,245,0.28),transparent_58%),radial-gradient(80%_100%_at_0%_100%,rgba(181,125,255,0.12),transparent_60%)]" />
            </div>
            <div className="home-canvas-grain absolute inset-0" />
          </div>

          <div className="max-w-3xl">
            <Eyebrow className="!text-accent [&>span]:bg-accent dark:!text-accent-text dark:[&>span]:bg-accent-text">
              {eyebrow}
            </Eyebrow>
            <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl lg:text-[48px]">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg dark:text-white/70">
              {description}
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref} size="lg">
              {primaryLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink
              href={secondaryHref}
              variant="outline-inverse"
              size="lg"
            >
              <CalendarDays className="h-4 w-4" />
              {secondaryLabel}
            </ButtonLink>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 dark:border-line dark:text-white/55">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent dark:text-accent-text" aria-hidden="true" />
              {site.availability}
            </span>
            <span>
              Email{" "}
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline dark:text-white/85"
              >
                {site.email}
              </a>
            </span>
            <span>
              WhatsApp{" "}
              <a
                href={whatsappMessageHref}
                target="_blank"
                rel="noreferrer noopener"
                className="text-foreground underline-offset-4 hover:underline dark:text-white/85"
              >
                {site.phoneDisplay}
              </a>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
