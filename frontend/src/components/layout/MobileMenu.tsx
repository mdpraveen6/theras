"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { emailHref, navItems, site, socialLinks, whatsappMessageHref } from "@/data/site";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <MobileMenuPanel
          key="mobile-menu"
          onClose={onClose}
          pathname={pathname}
        />
      ) : null}
    </AnimatePresence>
  );
}

function MobileMenuPanel({ onClose, pathname }: Omit<MobileMenuProps, "open">) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-surface text-foreground lg:hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[100px] dark:bg-accent/10" />
        <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand/[0.08] blur-[100px] dark:bg-brand/20" />
      </div>

      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
        <Logo />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-10 w-10 place-items-center rounded-none border border-line text-foreground transition-colors hover:border-accent-text hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-10 pt-2">
        <nav aria-label="Mobile primary">
          <ul>
            {navItems.map((item) =>
              item.label === "Services" ? (
                <li key={item.href} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((value) => !value)}
                    aria-expanded={servicesOpen}
                    className={cn(
                      "flex w-full items-center justify-between py-4 text-left text-[19px] font-medium uppercase tracking-[0.04em] transition-colors hover:text-accent-text",
                      isActive("/services") ? "text-accent-text" : "text-foreground",
                    )}
                  >
                    Services
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-muted transition-transform",
                        servicesOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300",
                      servicesOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="mb-4 grid gap-px border-l-2 border-accent bg-line pl-px">
                        <Link
                          href="/services"
                          onClick={onClose}
                          className="bg-surface px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text"
                        >
                          All services
                        </Link>
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={onClose}
                            className="flex items-center gap-2.5 bg-surface px-4 py-3 text-[13px] text-muted transition-colors hover:bg-background hover:text-foreground"
                          >
                            <Icon
                              name={service.icon}
                              className="h-4 w-4 text-accent-text"
                            />
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between py-4 text-[19px] font-medium uppercase tracking-[0.04em] transition-colors hover:text-accent-text",
                      isActive(item.href) ? "text-accent-text" : "text-foreground",
                    )}
                  >
                    {item.label}
                    <ArrowRight
                      className="h-4 w-4 text-muted"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="mt-8 grid gap-3">
          <ButtonLink href="/contact" size="lg" onClick={onClose}>
            Start a conversation
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink
            href={whatsappMessageHref}
            variant="secondary"
            size="lg"
            onClick={onClose}
          >
            Talk on WhatsApp
          </ButtonLink>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
            Contact
          </p>
          <div className="mt-4 grid gap-2.5 text-sm text-muted">
            <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {site.email}
            </a>
            <a
              href={whatsappMessageHref}
              target="_blank"
              rel="noreferrer noopener"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {site.phoneDisplay}
            </a>
            <span>
              {site.location} · {site.availability}
            </span>
          </div>

          <div className="mt-6 flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-none border border-line text-muted transition-colors hover:border-accent-text hover:text-accent-text"
              >
                <Icon name={social.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
