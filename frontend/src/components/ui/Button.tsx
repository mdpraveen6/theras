import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "secondary"
  | "ghost"
  | "whatsapp"
  | "inverse"
  | "outline-inverse";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-none border border-transparent text-[11px] font-semibold uppercase leading-none tracking-[0.14em] transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary:
    "btn-sheen bg-accent text-white hover:bg-accent-hover dark:text-[#1c0710]",
  secondary:
    "border-foreground/25 bg-transparent text-foreground hover:border-accent hover:text-accent",
  ghost: "text-foreground hover:text-accent",
  whatsapp:
    "btn-sheen bg-[#25D366] text-[#062b16] hover:bg-[#1ebe5a]",
  inverse:
    "btn-sheen-dark bg-white text-ink hover:bg-cream",
  "outline-inverse":
    "border-foreground/30 bg-transparent text-foreground hover:border-accent hover:text-accent dark:border-white/50 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[10px]",
  md: "h-11 px-5",
  lg: "h-[52px] px-6 text-[11px] sm:px-7 sm:text-[12px]",
};

type ButtonBaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonLinkProps = ButtonBaseProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

export function ButtonLink({
  href,
  external = false,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external || href.startsWith("http") || href.startsWith("mailto")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
        className={classes}
        data-variant={variant}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-variant={variant} {...rest}>
      {children}
    </Link>
  );
}

type ButtonProps = ButtonBaseProps &
  ComponentPropsWithoutRef<"button">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      data-variant={variant}
      {...rest}
    >
      {children}
    </button>
  );
}
