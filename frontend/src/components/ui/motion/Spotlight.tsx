"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
  /** Any CSS color. Keep it low alpha — this is a light, not a lamp. */
  color?: string;
  radius?: number;
  /** Raise the light above full-bleed background layers if needed. */
  overlayClassName?: string;
};

/**
 * Pointer-following radial highlight for dark surfaces. The overlay sits
 * behind later siblings, so content stays crisp. Pointer events are read from
 * the wrapper; touch input is ignored and reduced-motion visitors get a plain
 * static surface.
 */
export function Spotlight({
  children,
  className,
  color = "rgba(196, 181, 253, 0.13)",
  radius = 280,
  overlayClassName,
}: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    element.style.setProperty("--spot-opacity", "1");
  }

  function handlePointerLeave() {
    ref.current?.style.setProperty("--spot-opacity", "0");
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("relative", className)}
    >
      {reduce ? null : (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
            overlayClassName,
          )}
          style={{
            background: `radial-gradient(${radius}px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${color}, transparent 70%)`,
            opacity: "var(--spot-opacity, 0)",
          }}
        />
      )}
      {children}
    </div>
  );
}
