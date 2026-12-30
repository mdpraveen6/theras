"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FAQ } from "@/types";
import { cn } from "@/lib/utils";

export function FAQAccordion({
  faqs,
  className,
}: {
  faqs: FAQ[];
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div
      className={cn(
        "divide-y divide-line border-y border-line bg-transparent",
        className,
      )}
    >
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        const contentId = `faq-answer-${index}`;
        const buttonId = `faq-question-${index}`;

        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={contentId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:py-6"
              >
                <span
                  className={cn(
                    "text-[15px] font-medium leading-6 transition-colors sm:text-base",
                    open ? "text-accent-text" : "text-foreground",
                    "group-hover:text-accent-text",
                  )}
                >
                  {faq.question}
                </span>
                <span
                  className={cn(
                    "mt-0.5 grid h-8 w-8 shrink-0 place-items-center border transition-colors",
                    open
                      ? "border-accent bg-accent text-white"
                      : "border-line text-foreground group-hover:border-accent group-hover:text-accent-text",
                  )}
                  aria-hidden="true"
                >
                  {open ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={contentId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-all duration-300 ease-out",
                open
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted sm:pr-14 sm:text-[15px]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
