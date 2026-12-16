import type { Variants } from "framer-motion";

/**
 * Shared motion language for the site.
 *
 * One easing curve, two speed tiers, small travel distances. Keeping these
 * tokens in one place is what makes the animation feel deliberate rather than
 * decorative — every reveal and hover uses the same physics.
 */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
  /** Hover / press feedback. */
  micro: 0.2,
  /** Standard in-view reveal. */
  reveal: 0.6,
  /** Masked text lines. */
  mask: 0.7,
} as const;

export const VIEWPORT = { once: true, amount: 0.2 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, ease: EASE_OUT },
  },
};

/** Opacity-only fade — safe on elements that already animate their transform. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.reveal, ease: EASE_OUT },
  },
};

export const staggerContainer = (
  staggerChildren = 0.07,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

export const staggerItem = fadeUp;
