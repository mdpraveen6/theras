import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { WaveArt } from "@/components/ui/WaveArt";
import { emailHref, site } from "@/data/site";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/blog" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[82vh] items-center overflow-hidden bg-background pb-20 pt-36 text-foreground sm:pb-24 sm:pt-44">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 dark:hidden">
          <WaveArt
            variant="hero"
            sizes="100vw"
            className="object-cover object-[74%_42%] opacity-90"
          />
          <div className="absolute inset-0 bg-[radial-gradient(78%_78%_at_50%_46%,rgba(245,247,251,0.95)_0%,rgba(245,247,251,0.82)_54%,rgba(245,247,251,0.36)_100%)]" />
        </div>
        <div className="absolute inset-0 hidden dark:block">
          <WaveArt
            variant="dark"
            sizes="100vw"
            className="object-cover object-[72%_42%] opacity-70"
          />
          <div className="absolute inset-0 bg-[radial-gradient(78%_78%_at_50%_46%,rgba(10,6,20,0.95)_0%,rgba(10,6,20,0.82)_54%,rgba(10,6,20,0.42)_100%)]" />
        </div>
        <div className="home-canvas-grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p
              aria-hidden="true"
              className="bg-gradient-to-b from-foreground via-foreground/80 to-foreground/10 bg-clip-text font-display text-[96px] font-bold leading-none tracking-[-0.05em] text-transparent sm:text-[140px]"
            >
              404
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[11px] font-medium text-muted">
              <Compass className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Page not found
            </div>

            <h1 className="mt-6 text-balance text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl">
              This page took a wrong turn.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted">
              The link may be outdated, or the page may have moved during the
              rebuild. Nothing is broken — you just need a better route back.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/" size="lg">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to home
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Contact us
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-10 border-t border-line pt-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/80">
                Popular destinations
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:bg-surface hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-muted/80">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Still stuck?{" "}
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
