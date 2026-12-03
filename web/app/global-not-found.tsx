import type { Metadata } from "next";
import { alexandria, cormorant } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { JsFlag } from "@/components/js-flag";
import { NotFoundBody } from "@/components/not-found-body";
import "./globals.css";

/* صفحة ٤٠٤ للموقع كلّه. قبلها كان كل رابط قديم أو خاطئ يسقط على صفحة
   Next الافتراضية: إنجليزية، بلا lang ولا dir ولا شريط ولا طريق عودة.
   الاتفاقية العامّة — لا not-found داخل مجموعة مسارات — هي الوحيدة التي
   تملك <html> خاصّاً بها، ولذلك هي المستعملة هنا. لا شيء يُضاف إلى
   sitemap، وrobots هنا noindex صريح، فقفل السيو سليم.

   وهي تخدم /en أيضاً — عنوان إنجليزي مفقود لا يصل إلى حدود داخل
   مجموعة (en) إطلاقاً — فكانت تُقدَّم للزائر الإنجليزي عربيّةً
   مقلوبة الاتجاه. اللغة تُقرأ الآن من المسار في NotFoundBody،
   وlang وdir يُضبطان أدناه قبل أوّل رسم لا بعده. */
export const metadata: Metadata = {
  title: "الصفحة غير موجودة | لواء كونسبت",
  robots: { index: false, follow: true },
};

/* السمتان على <html> لا يملكهما مكوّن داخل الوثيقة، فيُكتبان هنا.
   وقبل الرسم: الوثيقة تصل عربيّة ثم تُصحَّح في السطر نفسه، فلا
   يرى الزائر الإنجليزي ومضة اتجاه. */
const LANG =
  "try{if(location.pathname==='/en'||location.pathname.startsWith('/en/'))" +
  "{var d=document.documentElement;d.lang='en';d.dir='ltr'}}catch(e){}";

export default function GlobalNotFound() {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${alexandria.variable} ${cormorant.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: LANG }} />
        <JsFlag />
        <ThemeProvider>
          <NotFoundBody />
        </ThemeProvider>
      </body>
    </html>
  );
}
