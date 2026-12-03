"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

export function ThemeToggle({ onMedia = false }: { onMedia?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  /* the control sits in both documents, so its name follows the page it is on:
     an English page naming its buttons in Arabic is a language error a screen
     reader reads out loud, not just a cosmetic one. */
  const path = usePathname() ?? "/";
  const en = path === "/en" || path.startsWith("/en/");
  const isDark = resolvedTheme === "dark";
  const label = en
    ? isDark ? "Switch to light mode" : "Switch to dark mode"
    : isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن";
  const fallback = en ? "Toggle theme" : "تبديل الوضع";

  return (
    <button
      type="button"
      className={"theme-toggle" + (onMedia ? " on-media" : "")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
    >
      {/* both icons ship; CSS shows one, so there is no hydration swap */}
      <span className="icon-sun" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" strokeLinecap="round" />
        </svg>
      </span>
      <span className="icon-moon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M20.4 14.3A8.6 8.6 0 1 1 9.7 3.6a6.9 6.9 0 0 0 10.7 10.7Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="sr-only">{ready ? label : fallback}</span>
    </button>
  );
}
