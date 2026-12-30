import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import {
  emailHref,
  footerCompanyLinks,
  legalLinks,
  site,
  socialLinks,
  whatsappMessageHref,
} from "@/data/site";
import { services } from "@/data/services";
import { COPYRIGHT_YEAR } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white/65">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(122,34,245,0.16),transparent_66%)] blur-[40px]" />
        <div className="absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(122,34,245,0.10),transparent_68%)] blur-[40px]" />
        <svg
          className="absolute -bottom-24 right-0 h-[24rem] w-[42rem] opacity-70"
          viewBox="0 0 672 384"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            <path
              d="M-40 260 C 130 160 260 310 430 220 S 620 110 720 190"
              strokeWidth="76"
              className="text-[#7c3aed]/[0.10] blur-[2px]"
            />
            <path
              d="M-40 322 C 140 230 280 364 460 286 S 640 190 720 256"
              strokeWidth="30"
              className="text-[#c4b5fd]/[0.08] blur-[1px]"
            />
            <path
              d="M-40 360 C 160 280 300 400 490 332 S 650 256 720 310"
              strokeWidth="1.5"
              className="text-[#c4b5fd]/25"
            />
          </g>
        </svg>
        <div className="absolute inset-x-0 top-0 h-px bg-accent/70" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.75fr_1fr_1.05fr]">
          <div>
            <div className="text-white">
              <Logo />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              A founder-led technology studio designing and building AI-native
              websites, custom software, and automation for businesses that
              value clarity over noise.
            </p>
            <div className="mt-7 flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid h-10 w-10 place-items-center rounded-none border border-white/20 text-white/60 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Company
            </p>
            <ul className="mt-5 space-y-3 text-[13px]">
              {footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Services
            </p>
            <ul className="mt-5 space-y-3 text-[13px]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Contact
            </p>
            <ul className="mt-5 space-y-4 text-[13px]">
              <li>
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/65 transition-colors hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappMessageHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-start gap-3 text-white/65 transition-colors hover:text-white"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/55">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                  aria-hidden="true"
                />
                <span>
                  {site.location}
                  <br />
                  {site.availability}
                </span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-accent-text"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-7 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>

      {/* Clearance for the mobile sticky CTA bar */}
      <div aria-hidden="true" className="h-20 md:hidden" />
    </footer>
  );
}
