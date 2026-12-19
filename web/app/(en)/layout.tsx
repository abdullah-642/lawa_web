import type { Metadata } from "next";
import { alexandria, cormorant } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { Motion } from "@/components/motion";
import { JsFlag } from "@/components/js-flag";
import { FabStack } from "@/components/fab-stack";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { entityLd } from "@/lib/ld";
import "../globals.css";

/* English gets its own document, so lang and dir are right at the root and
   every logical property mirrors by itself: the drawer opens from the right,
   Saud sits bottom-right, the client strip drifts the other way. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/icon-180.png",
  },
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
        {/* تأريض الكيان: كتلة واحدة في كل صفحة، تندمج بمعرّف المنشأة
            القائم ولا تحلّ محلّه. */}
        <JsonLd blocks={[entityLd()]} />
        <JsFlag />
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
