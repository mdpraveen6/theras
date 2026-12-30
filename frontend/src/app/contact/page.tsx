import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/contact/ContactForm";
import { FAQSection } from "@/components/ui/FAQSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icon";
import type { FAQ } from "@/types";
import {
  bookingHref,
  emailHref,
  site,
  whatsappMessageHref,
} from "@/data/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Tell The RAS about your project. Get an honest recommendation, a clear scope, and a timeline — usually within one business day. Email, WhatsApp, or send the enquiry form.",
  path: "/contact",
  keywords: [
    "contact The RAS",
    "hire web agency",
    "get a website quote",
    "AI automation enquiry",
    "web development Mumbai",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

const contactFaqs: FAQ[] = [
  {
    question: "How quickly will I hear back?",
    answer:
      "We aim to reply within one business day. If your enquiry is urgent, WhatsApp is the fastest channel — the number above reaches a real person, not a bot.",
  },
  {
    question: "What happens after I send the form?",
    answer:
      "We read the details, check whether we are a good fit, and reply with either a few clarifying questions or a suggested next step. The first conversation is a 30-minute call with no obligation.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. The RAS is based in Mumbai and works with clients worldwide. Calls are scheduled to overlap with your time zone, and communication is async-friendly.",
  },
  {
    question: "Can we sign an NDA before sharing details?",
    answer:
      "Yes, where needed. Mention it in your message and we will arrange the paperwork before you share anything confidential.",
  },
  {
    question: "Is there a minimum project size?",
    answer:
      "We take on focused projects as well as larger builds. The honest answer depends on scope and timing — share what you have in mind and we will tell you if it fits.",
  },
];

const nextSteps = [
  {
    title: "You share the goal",
    detail:
      "A few sentences about the business, the problem, and what a good outcome looks like.",
  },
  {
    title: "We reply with questions",
    detail:
      "Usually within one business day — and only the questions that matter for scoping.",
  },
  {
    title: "We talk it through",
    detail:
      "A short call to align on scope, timeline, and whether we are the right fit.",
  },
];

async function ContactFormWithParams({
  searchParams,
}: {
  searchParams: PageProps<"/contact">["searchParams"];
}) {
  const params = await searchParams;
  const service =
    typeof params.service === "string" ? params.service : undefined;
  const pkg = typeof params.package === "string" ? params.package : undefined;

  return (
    <ContactForm
      key={`${service ?? ""}-${pkg ?? ""}`}
      initialService={service}
      initialPackage={pkg}
    />
  );
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you are{" "}
            <span className="text-gradient">trying to build.</span>
          </>
        }
        description="Share the goal, the constraints, and what is not working today. You will get a straight answer about scope, timeline, and next steps — no sales script."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href={whatsappMessageHref} size="lg" external>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink
              href={emailHref}
              variant="outline-inverse"
              size="lg"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email us
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted dark:text-white/55">
              <Sparkles className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Direct lines
            </p>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-foreground/80 transition-colors hover:text-foreground dark:text-white/70 dark:hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/80 dark:text-white/45">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappMessageHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-start gap-3 text-foreground/80 transition-colors hover:text-foreground dark:text-white/70 dark:hover:text-white"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/80 dark:text-white/45">
                      WhatsApp &amp; phone
                    </span>
                    <span className="mt-0.5 block">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 border-t border-line pt-4 text-foreground/80 dark:border-line dark:text-white/70">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/80 dark:text-white/45">
                    Based in
                  </span>
                  <span className="mt-0.5 block">{site.location}</span>
                  <span className="mt-0.5 block text-xs text-muted dark:text-white/55">
                    {site.availability}
                  </span>
                </span>
              </li>
            </ul>
            <p className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-xs text-muted dark:border-line dark:text-white/55">
              <Clock3 className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Typical reply within one business day
            </p>
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <Reveal>
              <div>
                <Eyebrow>Project enquiry</Eyebrow>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  A few details are all we need to start.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                  Required fields are marked with an asterisk. If you are not
                  sure about the service or budget, choose “Not sure yet” — we
                  will help you shape it.
                </p>
                <div className="mt-7">
                  <Suspense fallback={<ContactForm />}>
                    <ContactFormWithParams searchParams={searchParams} />
                  </Suspense>
                </div>
              </div>
            </Reveal>

            <div className="space-y-4">
              <Reveal delay={0.05}>
                <div className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-text">
                    <CalendarDays className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    Prefer to book a call?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    A 30-minute conversation is usually enough to understand the
                    goal and whether we are the right fit.
                  </p>
                  <ButtonLink
                    href={bookingHref}
                    external
                    className="mt-4 w-full"
                  >
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    {site.bookingUrl ? "Book a call" : "Book via WhatsApp"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  {!site.bookingUrl ? (
                    <p className="mt-2.5 text-[11px] leading-4 text-muted">
                      The calendar widget is not live yet, so this opens
                      WhatsApp to arrange a time. No dead booking form.
                    </p>
                  ) : null}
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                    What happens next
                  </p>
                  <ol className="mt-4 space-y-4">
                    {nextSteps.map((step, index) => (
                      <li key={step.title} className="flex gap-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-background/60 font-display text-[10px] font-semibold text-accent-text">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {step.title}
                          </p>
                          <p className="mt-1 text-[13px] leading-5 text-muted">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="rounded-2xl border border-brand/20 bg-brand-soft/50 p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand dark:text-accent-text">
                    <Icon name="shield-check" className="h-3.5 w-3.5" />
                    No pressure
                  </p>
                  <p className="mt-3 text-sm leading-6 text-foreground/85">
                    The first conversation is free and there is no obligation.
                    If we are not the right fit, we will say so and point you in
                    a better direction where we can.
                  </p>
                  <p className="mt-3 text-xs text-muted">
                    We never sell or share your enquiry details. Read the{" "}
                    <a
                      href="/privacy-policy"
                      className="font-medium text-accent-text underline-offset-4 hover:underline"
                    >
                      privacy policy
                    </a>
                    .
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <FAQSection
        faqs={contactFaqs}
        eyebrow="Before you write"
        title="A few useful answers."
        description="Short, practical answers about replies, NDAs, and working across time zones. Anything else — just ask."
        showCta={false}
        className="border-t border-line bg-surface/30"
      />

      <JsonLd
        data={[breadcrumbSchema(crumbs), faqSchema(contactFaqs)]}
      />
    </>
  );
}
