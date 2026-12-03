import { Alexandria, Cormorant_Garamond } from "next/font/google";

/**
 * Arabic — primary, and the only face preloaded.
 * The Latin subset is deliberately NOT requested: Latin runs and numerals are
 * set in Cormorant via `.latin`, so a second Alexandria file would be ~31KB
 * downloaded to render almost nothing. Measured: the three original font files
 * were 99KB and FCP waited behind them (2140ms cold, 544ms warm).
 */
export const alexandria = Alexandria({
  subsets: ["arabic"],
  weight: ["300", "400", "500"],   // 700 was declared and never used
  variable: "--font-alexandria",
  display: "swap",
  // not preloaded: a preload link makes the font compete with the stylesheet
  // for the first bytes, and nothing paints until the stylesheet lands.
  // With swap, the fallback paints first and the Arabic face swaps in.
  preload: false,
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  adjustFontFallback: true,
});

/** Latin runs and numerals only, so it waits its turn. */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});
