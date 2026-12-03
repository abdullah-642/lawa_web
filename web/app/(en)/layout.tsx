import type { Metadata } from "next";
import { alexandria, cormorant } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { Motion } from "@/components/motion";
import { FabStack } from "@/components/fab-stack";
import { SITE } from "@/lib/site";
import "../globals.css";

/* English gets its own document, so lang and dir are right at the root and
   every logical property mirrors by itself: the drawer opens from the right,
   Saud sits bottom-right, the client strip drifts the other way. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: "/brand/favicon.svg" },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${alexandria.variable} ${cormorant.variable}`}
    >
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          {children}
          <FabStack />
          <Motion />
        </ThemeProvider>
      </body>
    </html>
  );
}
