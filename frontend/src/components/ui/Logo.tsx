import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
  href?: string | null;
};

type BrandMarkProps = {
  className?: string;
};

/**
 * The RAS brand mark: a cyan-to-violet tile with the monogram R and its
 * "spark". Kept as a shared export so the header, footer, and mobile menu all
 * render exactly the same icon.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <defs>
        <linearGradient
          id="the-ras-brand-gradient"
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#the-ras-brand-gradient)" />
      <path
        d="M12.5 28.5V11.5h7.9a5.4 5.4 0 0 1 0 10.8h-3.6l7.4 6.2"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.4" cy="12.4" r="2.1" fill="#fff" />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  showWordmark = true,
  href = "/",
}: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <BrandMark className={markClassName} />
      {showWordmark ? (
        <span className="font-display text-[20px] font-semibold leading-none tracking-[-0.02em]">
          The <span className="text-accent-text">RAS</span>
        </span>
      ) : null}
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      className="rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label="The RAS — home"
    >
      {content}
    </Link>
  );
}
