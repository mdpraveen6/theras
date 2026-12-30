import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WaveArt } from "@/components/ui/WaveArt";
import { emailHref, site, whatsappMessageHref } from "@/data/site";
import { cn } from "@/lib/utils";

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "light" | "dark";
};

export function CTASection({
  eyebrow = "Start a project",
  title = "Ready to build something that works?",
  description = "Tell us what you are trying to achieve. We will reply with honest next steps, a clear scope, and a timeline you can plan around.",
  primaryLabel = "Start a conversation",
  primaryHref = "/contact",
  secondaryLabel = "Talk on WhatsApp",
  secondaryHref = whatsappMessageHref,
  variant = "dark",
}: CTASectionProps) {
  const dark = variant === "dark";

  return (
    <section
      className={cn(
        "relative border-b border-line bg-background py-20 sm:py-24 lg:py-28 dark:border-line dark:bg-background",
      )}
    >
      <Container>
        <div
          className={cn(
            "relative isolate overflow-hidden border",
            dark
              ? "border-white/10 bg-[#080614] text-white dark:border-line dark:bg-[#080512]"
              : "border-line bg-surface text-foreground dark:border-line dark:bg-surface",
          )}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 overflow-hidden"
          >
            {dark ? (
              <>
                <WaveArt
                  variant="dark"
                  sizes="(min-width: 1280px) 1280px, 100vw"
                  className="object-cover object-[66%_52%] opacity-60"
                />
                <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(7,6,18,0.97)_0%,rgba(7,6,18,0.9)_36%,rgba(7,6,18,0.58)_66%,rgba(7,6,18,0.32)_100%)] dark:bg-[linear-gradient(102deg,rgba(8,5,18,0.97)_0%,rgba(8,5,18,0.9)_36%,rgba(8,5,18,0.58)_66%,rgba(8,5,18,0.32)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070612]/85 via-[#070612]/35 to-transparent dark:from-[#080512]/85 dark:via-[#080512]/35" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c4b5fd]/50 to-transparent dark:via-accent-bright/60" />
              </>
            ) : (
              <>
                <WaveArt
                  variant="hero"
                  sizes="(min-width: 1280px) 1280px, 100vw"
                  className="object-cover object-right opacity-80 dark:opacity-20"
                />
                <div className="absolute inset-0 bg-[linear-gradient(95deg,var(--surface)_0%,color-mix(in_oklab,var(--surface)_88%,transparent)_38%,transparent_78%)]" />
              </>
            )}
          </div>

          <div className="px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 xl:grid-cols-[1.3fr_0.7fr] xl:gap-16">
              <div>
                <p
                  className={cn(
                    "flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em]",
                    dark
                      ? "text-[#c7b5ff] dark:text-accent-bright"
                      : "text-accent dark:text-accent-bright",
                  )}
                >
                  <span
                    className={cn(
                      "h-px w-6",
                      dark
                        ? "bg-[#c7b5ff] dark:bg-accent-bright"
                        : "bg-accent dark:bg-accent-bright",
                    )}
                    aria-hidden="true"
                  />
                  {eyebrow}
                </p>
                <h2
                  className={cn(
                    "mt-6 max-w-3xl text-balance text-[34px] font-light leading-[1.02] tracking-[-0.045em] sm:text-[48px] lg:text-[60px]",
                    dark ? "text-white" : "text-foreground dark:text-white",
                  )}
                >
                  {title}
                </h2>
                <p
                  className={cn(
                    "mt-6 max-w-2xl text-[15px] leading-7 sm:text-base",
                    dark ? "text-white/65" : "text-muted dark:text-white/60",
                  )}
                >
                  {description}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <ButtonLink
                    href={primaryHref}
                    size="lg"
                    variant="inverse"
                    className="btn-cut h-14 px-8 tracking-[0.18em]"
                  >
                    {primaryLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ButtonLink>
                  <ButtonLink
                    href={secondaryHref}
                    variant="outline-inverse"
                    size="lg"
                    className={cn(
                      "h-14 px-6 tracking-[0.16em]",
                      dark
                        ? "border-white/30 text-white hover:border-white hover:bg-white hover:text-ink dark:border-white/30 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-ink"
                        : "",
                    )}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {secondaryLabel}
                  </ButtonLink>
                </div>
              </div>

              <div
                className={cn(
                  "flex flex-col justify-end border-t pt-6 text-[13px] leading-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0",
                  dark
                    ? "border-white/12 text-white/60"
                    : "border-line text-muted dark:border-white/10",
                )}
              >
                <p
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-[0.2em]",
                    dark ? "text-white/40" : "text-muted/80 dark:text-white/40",
                  )}
                >
                  Direct lines
                </p>
                <p className="mt-4 inline-flex items-start gap-2.5">
                  <Sparkles
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      dark
                        ? "text-[#c7b5ff] dark:text-accent-bright"
                        : "text-accent dark:text-accent-bright",
                    )}
                    aria-hidden="true"
                  />
                  {site.availability}
                </p>
                <p className="mt-3">
                  Email{" "}
                  <a
                    href={emailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "underline-offset-4 transition-colors hover:underline",
                      dark
                        ? "text-white/85 hover:text-white"
                        : "text-foreground/80 hover:text-foreground dark:text-white/80 dark:hover:text-white",
                    )}
                  >
                    {site.email}
                  </a>
                </p>
                <p>
                  WhatsApp{" "}
                  <a
                    href={whatsappMessageHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      "underline-offset-4 transition-colors hover:underline",
                      dark
                        ? "text-white/85 hover:text-white"
                        : "text-foreground/80 hover:text-foreground dark:text-white/80 dark:hover:text-white",
                    )}
                  >
                    {site.phoneDisplay}
                  </a>
                </p>
                <p
                  className={cn(
                    "mt-6 border-t pt-4 text-[10px] font-semibold uppercase tracking-[0.18em]",
                    dark
                      ? "border-white/12 text-white/40"
                      : "border-line text-muted/80 dark:border-white/10 dark:text-white/40",
                  )}
                >
                  {site.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
