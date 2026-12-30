import type { ReactNode } from "react";

/**
 * Wraps the app with the shared page background and foreground tokens so every
 * route inherits the same light/dark theme palette.
 */
export function ThemeScope({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {children}
    </div>
  );
}
