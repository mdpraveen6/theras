"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * Keeps the homepage on the violet accent system while restoring the
 * navy/blue enterprise palette on every interior route. Both share the same
 * white surface tokens (--background, --surface, --muted, --line).
 */
export function ThemeScope({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div
      className={cn(
        "min-h-screen bg-background text-foreground",
        !isHome && "legacy-theme",
      )}
    >
      {children}
    </div>
  );
}
