import Image from "next/image";
import { cn } from "@/lib/utils";

const sources = {
  /** Light, airy blue satin waves on white — hero banners. */
  hero: "/images/hero-waves.jpg",
  /** Rich deep-blue waves filling the frame — card covers and bands. */
  card: "/images/card-waves.jpg",
  /** Midnight navy luminous waves — dark panels and dark mode. */
  dark: "/images/cta-waves.jpg",
} as const;

export type WaveVariant = keyof typeof sources;

type WaveArtProps = {
  variant?: WaveVariant;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

/**
 * Decorative brand wave artwork. Renders a `fill` image, so the parent
 * element must be positioned (`relative` / `absolute`) with a size.
 */
export function WaveArt({
  variant = "card",
  className,
  sizes = "100vw",
  preload = false,
}: WaveArtProps) {
  return (
    <Image
      src={sources[variant]}
      alt=""
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none object-cover",
        className,
      )}
    />
  );
}
