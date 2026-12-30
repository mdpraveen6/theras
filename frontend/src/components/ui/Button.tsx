import Link from "next/link";
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "secondary"
  | "ghost"
  | "whatsapp"
  | "inverse"
  | "outline-inverse";
type Size = "sm" | "md" | "lg";

/**
 * Label-driven hover effects: the same CTA label always gets the same hover
 * motion, and different labels get distinct premium treatments.
 */
const hoverEffects: Record<string, string> = {
  "Start a project": "nav-cta",
  "Start a conversation": "cta-sheen",
  "Explore our work": "cta-ghost",
  "Explore AI automation": "fx-aurora-bloom",
  "View all work": "fx-frame-corners",
  "More about The RAS": "fx-tide",
  "Explore industries": "fx-orbit-arrow",
  "The full nine-step process": "fx-steps",
  "All insights": "fx-highlight",
  "Ask a question": "fx-ripple",
  "Talk on WhatsApp": "fx-ping",
};

function labelText(children: ReactNode): string {
  let text = "";
  Children.forEach(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      text += ` ${child}`;
    } else if (isValidElement<{ children?: ReactNode }>(child)) {
      if (child.type === "svg") return;
      text += ` ${labelText(child.props.children)}`;
    }
  });
  return text.replace(/\s+/g, " ").trim();
}

function hoverEffectFor(children: ReactNode): string {
  return hoverEffects[labelText(children)] ?? "";
}

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none border border-transparent text-[11px] font-semibold uppercase leading-none tracking-[0.14em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary:
    "border-foreground/25 bg-transparent text-foreground hover:border-accent-text hover:text-accent-text",
  ghost: "text-foreground hover:text-accent-text",
  whatsapp:
    "bg-[#25D366] text-[#062b16] hover:bg-[#1ebe5a]",
  inverse:
    "bg-white text-ink hover:bg-cream",
  "outline-inverse":
    "border-foreground/30 bg-transparent text-foreground hover:border-accent-text hover:text-accent-text dark:border-white/50 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[10px]",
  md: "h-11 px-5",
  lg: "h-[52px] px-6 text-[11px] sm:px-7 sm:text-[12px]",
};

function chamfer(variant: Variant, size: Size) {
  if (variant !== "primary" && variant !== "inverse") return "";
  return size === "sm" ? "btn-cut-sm" : "btn-cut";
}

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
  const classes = cn(
    base,
    variants[variant],
    chamfer(variant, size),
    sizes[size],
    hoverEffectFor(children),
    className,
  );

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
      className={cn(
        base,
        variants[variant],
        chamfer(variant, size),
        sizes[size],
        hoverEffectFor(children),
        className,
      )}
      data-variant={variant}
      {...rest}
    >
      {children}
    </button>
  );
}
