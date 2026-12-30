import type { ReactNode } from "react";
import { AlertTriangle, Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { emailHref, site, whatsappMessageHref } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalPage({
  title,
  description,
  updated,
  sections,
}: LegalPageProps) {
  const crumbs = [{ name: "Home", href: "/" }, { name: title }];

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        description={description}
        breadcrumbs={[{ name: "Home", href: "/" }, { name: title }]}
        compact
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-32 rounded-2xl border border-line bg-surface/60 p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  On this page
                </p>
                <nav aria-label={`${title} contents`} className="mt-3">
                  <ol className="space-y-2 text-[13px] leading-5">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-muted transition-colors hover:text-accent-text"
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <p className="mt-5 border-t border-line pt-4 text-[11px] leading-4 text-muted">
                  Last updated
                  <br />
                  <span className="font-medium text-foreground/80">
                    {updated}
                  </span>
                </p>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="flex gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] p-4 sm:p-5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Draft for company and legal review
                  </p>
                  <p className="mt-1.5 text-[13px] leading-6 text-muted">
                    This page reflects how the website is currently built and
                    what The RAS actually does with enquiry data. It is not
                    legal advice. Any item marked{" "}
                    <span className="legal-flag">[CONFIRM]</span> must be
                    verified and the whole document reviewed by a qualified
                    adviser before it is relied on publicly.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs text-muted lg:hidden">
                Last updated: {updated}
              </p>

              <div className="mt-9 space-y-11">
                {sections.map((section) => (
                  <Reveal key={section.id}>
                    <section
                      id={section.id}
                      aria-labelledby={`${section.id}-heading`}
                      className="scroll-mt-32"
                    >
                      <h2
                        id={`${section.id}-heading`}
                        className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                      >
                        {section.title}
                      </h2>
                      <div className="legal-copy mt-4">{section.content}</div>
                    </section>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="mt-12 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    Questions about this document?
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Email{" "}
                    <a
                      href={emailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent-text underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>{" "}
                    or message{" "}
                    <a
                      href={whatsappMessageHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-medium text-accent-text underline-offset-4 hover:underline"
                    >
                      {site.phoneDisplay}
                    </a>{" "}
                    on WhatsApp. Based in {site.location}.
                  </p>
                  <div className="mt-4">
                    <ButtonLink href="/contact" variant="secondary" size="sm">
                      Contact The RAS
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
