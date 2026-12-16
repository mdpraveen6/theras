"use client";

import type { ComponentProps, ComponentType, ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeIn, staggerContainer, staggerItem } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// framer-motion's drag props collide with Next Link's DOM drag types. The
// wrapper below keeps the public API typed as Next's Link, so only the internal
// motion component needs the cast.
const MotionLink = motion.create(
  Link as unknown as ComponentType<{ children?: ReactNode } & Record<string, unknown>>,
) as ComponentType<{ children?: ReactNode } & Record<string, unknown>>;

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  as?: "div" | "ul" | "ol";
};

/**
 * Parent wrapper that sequences its `StaggerItem` children when scrolled into
 * view. Inherits nothing from the page; the children own their variants.
 */
export function Stagger({
  children,
  className,
  stagger = 0.07,
  delayChildren = 0,
  as = "div",
}: StaggerProps) {
  const reduce = useReducedMotion();

  const props = {
    "data-reveal": "",
    className: cn(className),
    variants: staggerContainer(stagger, delayChildren),
    initial: reduce ? (false as const) : ("hidden" as const),
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.15 },
  };

  if (as === "ul") return <motion.ul {...props}>{children}</motion.ul>;
  if (as === "ol") return <motion.ol {...props}>{children}</motion.ol>;
  return <motion.div {...props}>{children}</motion.div>;
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
};

export function StaggerItem({
  children,
  className,
  as = "div",
}: StaggerItemProps) {
  const reduce = useReducedMotion();

  const props = {
    "data-reveal": "",
    className: cn(className),
    variants: reduce ? undefined : staggerItem,
  };

  if (as === "li") return <motion.li {...props}>{children}</motion.li>;
  return <motion.div {...props}>{children}</motion.div>;
}

type StaggerLinkProps = {
  variant?: "rise" | "fade";
} & Omit<ComponentProps<typeof Link>, "className"> & {
    className?: string;
  };

/**
 * A stagger child that is itself a link. Useful for grids where the link must
 * stay the grid item (so `col-span` / `h-full` keep working). Use `fade` when
 * the link has its own hover transform — two transforms on one element fight.
 */
export function StaggerLink({
  children,
  className,
  variant = "rise",
  ...rest
}: StaggerLinkProps) {
  const reduce = useReducedMotion();

  return (
    <MotionLink
      {...({ "data-reveal": "" } as Record<string, string>)}
      variants={reduce ? undefined : variant === "fade" ? fadeIn : staggerItem}
      className={className}
      {...rest}
    >
      {children}
    </MotionLink>
  );
}
