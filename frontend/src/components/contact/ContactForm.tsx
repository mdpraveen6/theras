"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { services } from "@/data/services";
import { emailHref, site, whatsappMessageHref } from "@/data/site";
import {
  budgetOptions,
  contactSchema,
  preferredContactMethods,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

type FormErrors = Partial<Record<keyof ContactFormValues | "form", string>>;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  preferred: "Email",
  consent: false,
  website: "",
};

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-background/60 px-3.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent aria-[invalid=true]:border-red-500/70";

const labelClass = "mb-1.5 block text-[13px] font-medium text-foreground";

function buildInitialValues(
  initialService?: string,
  initialPackage?: string,
): ContactFormValues {
  const next: ContactFormValues = { ...initialValues };

  if (initialService) {
    const match = services.find(
      (item) =>
        item.name.toLowerCase() === initialService.toLowerCase() ||
        item.slug === initialService,
    );
    if (match) {
      next.service = match.name;
    }
  }

  if (initialPackage) {
    next.message = `I'm interested in the ${initialPackage} engagement. Here is a little about my project: `;
  }

  return next;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
      {message}
    </p>
  );
}

type ContactFormProps = {
  initialService?: string;
  initialPackage?: string;
};

export function ContactForm({
  initialService,
  initialPackage,
}: ContactFormProps = {}) {
  const [values, setValues] = useState<ContactFormValues>(() =>
    buildInitialValues(initialService, initialPackage),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof ContactFormValues>(
    key: K,
    value: ContactFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailure(null);

    const result = contactSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fieldErrors[key as keyof FormErrors]) {
          fieldErrors[key as keyof FormErrors] = issue.message;
        }
      }
      setErrors(fieldErrors);
      const firstKey = Object.keys(fieldErrors)[0];
      if (firstKey) {
        const field = formRef.current?.querySelector<HTMLElement>(
          `[name="${firstKey}"]`,
        );
        field?.focus();
      }
      return;
    }

    // Honeypot: silently stop bots.
    if (result.data.website) {
      setSuccess(true);
      return;
    }

    try {
      setSubmitting(true);

      const data = result.data;
      const formData = new FormData();
      formData.append("access_key", site.web3formsAccessKey);
      formData.append("subject", `New enquiry from ${data.name} — ${data.service}`);
      formData.append("from_name", "The RAS website");
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("phone", data.phone || "Not provided");
      formData.append("company", data.company || "Not provided");
      formData.append("service", data.service);
      formData.append("budget", data.budget);
      formData.append("preferred", data.preferred);
      formData.append("message", data.message);
      formData.append("consent", data.consent ? "Yes" : "No");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !payload?.success) {
        throw new Error(
          `The enquiry could not be sent. Please try again or email us directly at ${site.email}.`,
        );
      }

      setSuccess(true);
    } catch (error) {
      setFailure(
        error instanceof Error && error.message
          ? error.message
          : `Something went wrong. Please try again or email us directly at ${site.email}.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div
        className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          Thank you — your enquiry has been sent.
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          We have received your details and will reply as soon as possible,
          usually within one business day.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappMessageHref}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-cut-sm inline-flex h-11 items-center justify-center gap-2 bg-[#25D366] px-5 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-[#062b16] transition-colors hover:bg-[#1ebe5a]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Continue on WhatsApp
          </a>
          <a
            href={emailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cut-sm inline-flex h-11 items-center justify-center gap-2 border border-foreground/25 bg-transparent px-5 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-foreground transition-colors hover:border-accent-text hover:text-accent-text"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email us directly
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(buildInitialValues(initialService, initialPackage));
              setErrors({});
              setSuccess(false);
            }}
            className="inline-flex h-11 items-center justify-center px-4 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-muted transition-colors hover:text-accent-text"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name <span className="text-accent-text">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
            placeholder="Your name"
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Business email <span className="text-accent-text">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
            placeholder="you@company.com"
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone <span className="text-muted">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
            placeholder="+91 00000 00000"
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company <span className="text-muted">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={inputClass}
            placeholder="Company or brand"
          />
          <FieldError id="company-error" message={errors.company} />
        </div>

        <div>
          <label htmlFor="service" className={labelClass}>
            Service required <span className="text-accent-text">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={cn(inputClass, "appearance-none pr-9")}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <FieldError id="service-error" message={errors.service} />
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Budget range <span className="text-accent-text">*</span>
          </label>
          <select
            id="budget"
            name="budget"
            required
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "budget-error" : undefined}
            className={cn(inputClass, "appearance-none pr-9")}
          >
            <option value="">Select a range</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError id="budget-error" message={errors.budget} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Project details <span className="text-accent-text">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            className={cn(inputClass, "h-auto resize-y py-3 leading-6")}
            placeholder="What are you building, what is not working, and what does success look like?"
          />
          <p id="message-hint" className="mt-1.5 text-xs text-muted">
            A few sentences is enough. The more context, the better the reply.
          </p>
          <FieldError id="message-error" message={errors.message} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={labelClass}>Preferred contact method</legend>
          <div className="flex flex-wrap gap-2">
            {preferredContactMethods.map((option) => {
              const active = values.preferred === option;
              return (
                <label
                  key={option}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-background/60 text-muted hover:border-accent/40 hover:text-foreground",
                  )}
                >
                  <input
                    type="radio"
                    name="preferred"
                    value={option}
                    checked={active}
                    onChange={() => update("preferred", option)}
                    className="sr-only"
                  />
                  {option}
                </label>
              );
            })}
          </div>
          <FieldError id="preferred-error" message={errors.preferred} />
        </fieldset>

        <div className="sm:col-span-2">
          <label
            htmlFor="consent"
            className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-5 text-muted"
          >
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => update("consent", event.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-0.5 h-4 w-4 rounded border-line text-brand accent-[var(--brand)]"
            />
            <span>
              I agree to The RAS processing my details to respond to this
              enquiry, as described in the{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-accent-text underline-offset-4 hover:underline"
              >
                privacy policy
              </Link>
              .
            </span>
          </label>
          <FieldError id="consent-error" message={errors.consent} />
        </div>
      </div>

      {errors.form || failure ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-500/25 bg-red-500/[0.06] px-4 py-3 text-sm text-red-600 dark:text-red-400"
        >
          {failure ?? errors.form}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted">
          No newsletters or spam. Just a reply about your enquiry.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn-cut inline-flex h-12 items-center justify-center gap-2 bg-accent px-6 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send enquiry
            </>
          )}
        </button>
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={values.website}
        onChange={(event) => update("website", event.target.value)}
        className="pointer-events-none absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <ArrowRight className="h-3 w-3 text-accent-text" aria-hidden="true" />
          Typical reply within one business day
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mail className="h-3 w-3 text-accent-text" aria-hidden="true" />
          {site.email}
        </span>
      </div>
    </form>
  );
}
