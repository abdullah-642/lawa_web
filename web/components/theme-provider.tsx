"use client";

import { ThemeProvider as NextThemes } from "next-themes";
import type { ReactNode } from "react";

/**
 * defaultTheme="light" — light is the brand's official mode, so a first visit
 * opens light whatever the device prefers; the toggle still switches, and the
 * choice is remembered. disableTransitionOnChange is deliberately NOT set:
 * the 300ms cross-fade on background-color / color / border-color is intended.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes
      attribute="data-theme"
      defaultTheme="light"
      enableSystem={false}
      storageKey="liwa-theme"
    >
      {children}
    </NextThemes>
  );
}
