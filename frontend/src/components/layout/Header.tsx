"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandMark } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { emailHref, navItems, site } from "@/data/site";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const leftNav = navItems.slice(0, 4);
const rightNav = navItems.slice(4);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  function openServices() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }

  function scheduleCloseServices() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  }

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  function handleNavCtaPointerMove(event: PointerEvent<HTMLAnchorElement>) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    button.style.setProperty("--nav-cta-x", `${event.clientX - rect.left}px`);
    button.style.setProperty("--nav-cta-y", `${event.clientY - rect.top}px`);
  }

  function renderServicesDropdown() {
    return (
      <AnimatePresence>
        {servicesOpen ? (
          <motion.div
            key="services-menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 top-full w-[620px] pt-4"
          >
            <div
              id="services-menu"
              className="overflow-hidden border border-line bg-surface shadow-[0_28px_70px_-38px_rgba(10,8,56,0.55)]"
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Capabilities
                </p>
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              </div>
              <div className="grid gap-px bg-line sm:grid-cols-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={() => setServicesOpen(false)}
                    className="group flex gap-3 bg-surface p-3.5 transition-colors hover:bg-background"
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-line text-accent-text transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Icon name={service.icon} className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-foreground transition-colors group-hover:text-accent-text">
                        {service.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-5 text-muted">
                        {service.tagline}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className="flex items-center justify-between border-t border-line bg-accent px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent-hover"
              >
                View all services
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    );
  }

  function renderServicesButton() {
    return (
      <div
        className="relative"
        onMouseEnter={openServices}
        onMouseLeave={scheduleCloseServices}
      >
        <button
          type="button"
          aria-expanded={servicesOpen}
          aria-haspopup="true"
          aria-controls="services-menu"
          onClick={() => setServicesOpen((open) => !open)}
          className={cn(
            "relative flex items-center gap-1.5 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-foreground/75 transition-colors after:absolute after:-bottom-0.5 after:inset-x-0 after:h-px after:bg-accent after:opacity-0 after:transition-opacity hover:text-foreground hover:after:opacity-100",
            isActive("/services") &&
              "text-accent-text after:opacity-100 hover:text-accent-text",
          )}
        >
          Services
          <ChevronDown
            className={cn(
              "h-3 w-3 transition-transform",
              servicesOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
        {renderServicesDropdown()}
      </div>
    );
  }

  const navLinkClass = (href: string) =>
    cn(
      "relative py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/65 transition-colors after:absolute after:-bottom-0.5 after:inset-x-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-foreground hover:after:scale-x-100",
      isActive(href) && "text-foreground after:scale-x-100",
    );

  const wordmark = (
    <Link
      href="/"
      aria-label="The RAS — home"
      onClick={() => setServicesOpen(false)}
      className="group flex items-center justify-center gap-3 leading-none"
    >
      <BrandMark className="h-9 w-9 sm:h-10 sm:w-10" />
      <span className="flex flex-col items-center leading-none">
        <span className="pl-[0.3em] font-display text-[17px] font-medium uppercase tracking-[0.3em] text-foreground transition-colors group-hover:text-accent sm:text-[19px] dark:text-white dark:group-hover:text-accent-bright">
          The RAS
        </span>
        <span className="mt-1.5 flex items-center gap-2 text-[7px] font-medium uppercase tracking-[0.32em] text-muted sm:text-[7.5px]">
          <span
            className="hidden h-px w-3 bg-accent/70 sm:block"
            aria-hidden="true"
          />
          AI-native studio
          <span
            className="hidden h-px w-3 bg-accent/70 sm:block"
            aria-hidden="true"
          />
        </span>
      </span>
    </Link>
  );

  const mobileMenuButton = (
    <button
      type="button"
      onClick={() => setMobileOpen(true)}
      aria-label="Open menu"
      aria-expanded={mobileOpen}
      aria-controls="mobile-navigation"
      className="grid h-10 w-10 place-items-center rounded-none border border-line text-foreground transition-colors hover:border-accent-text hover:text-accent-text lg:hidden"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 5h14M2 9h14M2 13h14"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </button>
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-line text-foreground backdrop-blur-xl transition-shadow duration-300 dark:border-line",
          scrolled
            ? "bg-surface/92 shadow-[0_18px_40px_-32px_rgba(10,8,56,0.45)] dark:bg-background/92"
            : "bg-surface/78 dark:bg-background/70",
        )}
      >
        {/* Thin editorial utility strip */}
        <div
          className={cn(
            "hidden overflow-hidden border-b border-white/[0.08] bg-[#0b0716] text-white/65 transition-[height,opacity] duration-300 lg:block",
            scrolled ? "h-0 opacity-0" : "h-8 opacity-100",
          )}
        >
          <div className="mx-auto flex h-8 w-full max-w-7xl items-center justify-between gap-6 px-8 text-[9px] font-medium uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2.5">
              <span className="h-1 w-1 bg-[#22d3ee]" aria-hidden="true" />
              AI-native websites · software · automation
            </span>
            <div className="flex items-center gap-5">
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="normal-case tracking-[0.08em] text-white/75 transition-colors hover:text-white"
              >
                {site.email}
              </a>
              <span className="h-3 w-px bg-white/20" aria-hidden="true" />
              <span>Mumbai · Working worldwide</span>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "mx-auto grid w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 transition-[height] duration-300 sm:px-7 lg:grid-cols-[1fr_auto_1fr] lg:px-8",
            scrolled ? "h-[64px] lg:h-[68px]" : "h-[66px] lg:h-[84px]",
          )}
        >
          {/* Left cluster */}
          <div className="flex items-center justify-start">
            <div className="lg:hidden">
              <ThemeToggle className="h-10 w-10" />
            </div>
            <nav
              aria-label="Primary left"
              className="hidden items-center gap-7 lg:flex xl:gap-8"
            >
              {leftNav.map((item) =>
                item.label === "Services" ? (
                  <div key={item.href}>{renderServicesButton()}</div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setServicesOpen(false)}
                    className={navLinkClass(item.href)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </div>

          {/* Centered typographic lockup with brand mark */}
          <div className="justify-self-center lg:-translate-x-8 xl:-translate-x-12">
            {wordmark}
          </div>

          {/* Right cluster */}
          <div className="flex items-center justify-end gap-6">
            <nav
              aria-label="Primary right"
              className="hidden items-center gap-7 lg:flex xl:gap-8"
            >
              {rightNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setServicesOpen(false)}
                  className={navLinkClass(item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <span className="h-5 w-px bg-line" aria-hidden="true" />
              <ThemeToggle className="h-9 w-9" />
              <ButtonLink
                href="/contact"
                size="sm"
                onPointerMove={handleNavCtaPointerMove}
                className="btn-cut-sm hidden h-10 px-5 text-[10px] tracking-[0.16em] xl:inline-flex"
              >
                Start a project
                <span
                  aria-hidden="true"
                  className="relative block h-3.5 w-3.5 overflow-hidden"
                >
                  <ArrowUpRight className="absolute inset-0 h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:-translate-y-full" />
                  <ArrowUpRight className="absolute inset-0 h-3.5 w-3.5 -translate-x-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
                </span>
              </ButtonLink>
            </div>

            {mobileMenuButton}
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
