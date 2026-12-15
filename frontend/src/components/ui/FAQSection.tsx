import type { ReactNode } from "react";
import type { FAQ } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type FAQSectionProps = {
  faqs: FAQ[];
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  id?: string;
  className?: string;
  showCta?: boolean;
};

export function FAQSection({
  faqs,
  eyebrow = "Questions",
  title = "Answers before you ask.",
  description = "Still unsure about something? Send a message and we will give you a straight answer — no sales script.",
  id = "faq",
  className,
  showCta = true,
}: FAQSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate scroll-mt-32 overflow-hidden border-y border-line bg-background py-20 sm:py-28",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-accent/[0.07] blur-[100px] animate-aurora" />
        <div className="absolute -bottom-32 -left-28 h-[26rem] w-[26rem] rounded-full bg-brand/[0.07] blur-[100px] animate-aurora-slow" />
        <div className="absolute -left-24 top-1/3 h-64 w-64 rounded-full border border-dashed border-accent/15 animate-orbit-reverse" />
      </div>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            {showCta ? (
              <div className="mt-8">
                <ButtonLink href="/contact" variant="secondary">
                  Ask a question
                </ButtonLink>
              </div>
            ) : null}
          </div>
          <FAQAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
