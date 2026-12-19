import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsultCta } from "@/components/consult-cta";
import { JsonLd } from "@/components/json-ld";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { pageLd, crumbLd } from "@/lib/ld";
import { CEO, GREEN_ZONE_URL, personLd } from "@/lib/people";

/* صفحة جديدة. لم يُمسّ أيّ عنوان أو وصف أو canonical أو hreflang أو
   JSON-LD أو h1 لصفحة قائمة.

   وما يرد هنا من وقائع محصورٌ فيما أكّده العميل: الاسم، والمنصب،
   والجهتان. ما عداه — سيرة، أو سنوات، أو شهادات — موضوع في خانة
   واحدة معلَّمة [يحتاج تأكيد من العميل]، ولم يُملأ بالتخمين. */
export const metadata: Metadata = {
  title: "أحمد ربيع الكندي — الرئيس التنفيذي | لواء كونسبت وغرين زون",
  description:
    "أحمد ربيع الكندي، الرئيس التنفيذي للواء كونسبت ومجموعة غرين زون: الجهة التي تقود تصميم وتنفيذ المساحات التجارية والسكنية في السعودية منذ 2017.",
  alternates: {
    canonical: "/about/ceo",
    languages: { ar: "/about/ceo", en: "/en/about/ceo", "x-default": "/about/ceo" },
  },
  openGraph: {
    type: "profile",
    siteName: "Liwa Concept Design",
    title: "أحمد ربيع الكندي — الرئيس التنفيذي للواء كونسبت وغرين زون",
    description:
      "من يقود لواء كونسبت ومجموعة غرين زون، وما الذي يعنيه ذلك لمن يسلّم مشروعه لجهة واحدة.",
    url: "/about/ceo",
    images: ["/team/ahmed-alkindi-900.jpg"],
    locale: "ar_SA",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "أحمد ربيع الكندي — الرئيس التنفيذي | لواء كونسبت",
    description: "الرئيس التنفيذي للواء كونسبت ومجموعة غرين زون.",
    images: ["/team/ahmed-alkindi-900.jpg"],
  },
};

export default function CeoPage() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/about/ceo",
            name: "أحمد ربيع الكندي — الرئيس التنفيذي | لواء كونسبت وغرين زون",
            description:
              "أحمد ربيع الكندي، الرئيس التنفيذي للواء كونسبت ومجموعة غرين زون.",
            lang: "ar",
          }),
          personLd("ar"),
          crumbLd([
            { path: "/", name: "الرئيسية" },
            { path: "/about/ceo", name: "الرئيس التنفيذي" },
          ]),
        ]}
      />
      <SiteHeader
        nav={NAV_AR}
        cta={{ href: "/#contact", label: "احجز استشارتك" }}
        wordmarkAlt={BRAND.nameAr}
      />
      <main id="main">
        <header className="page-head">
          <div className="shell">
            <nav className="crumbs" aria-label="مسار التنقل">
              <ol>
                <li>
                  <Link href="/">الرئيسية</Link>
                </li>
                <li>
                  <span aria-current="page">الرئيس التنفيذي</span>
                </li>
              </ol>
            </nav>
            <p className="page-kicker">{CEO.roleAr}</p>
            <h1 className="page-title">{CEO.nameAr}</h1>
            <p className="page-sub">
              الرئيس التنفيذي لـ{BRAND.nameAr} و
              <a href={GREEN_ZONE_URL} target="_blank" rel="noopener">
                {BRAND.groupAr}
              </a>
              .
            </p>
          </div>
        </header>

        <section className="section">
          <div className="shell">
            <div className="leader">
              <figure className="leader-portrait">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/team/ahmed-alkindi-560.avif 560w, /team/ahmed-alkindi-900.avif 900w"
                    sizes="(max-width: 52rem) 100vw, 320px"
                  />
                  <source
                    type="image/webp"
                    srcSet="/team/ahmed-alkindi-560.webp 560w, /team/ahmed-alkindi-900.webp 900w"
                    sizes="(max-width: 52rem) 100vw, 320px"
                  />
                  <img
                    src="/team/ahmed-alkindi-900.jpg"
                    srcSet="/team/ahmed-alkindi-560.jpg 560w, /team/ahmed-alkindi-900.jpg 900w"
                    sizes="(max-width: 52rem) 100vw, 320px"
                    alt={CEO.altAr}
                    width={900}
                    height={1600}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
                <figcaption>
                  {CEO.nameAr} — {CEO.roleAr}، {CEO.ofAr}
                </figcaption>
              </figure>

              <div className="article">
                <p className="lead">
                  أحمد ربيع الكندي هو الرئيس التنفيذي لـ{BRAND.nameAr} ولمجموعة غرين زون. المنصب
                  يجمع الجهتين تحت قرار واحد: الاستوديو الذي يُصمّم، والمجموعة التي ينتمي إليها.
                </p>

                <section className="art-sec">
                  <h2 className="prose-h2">ما الذي يقوده؟</h2>
                  <p>
                    <strong>{BRAND.nameAr}</strong> — استوديو تصميم داخلي وتنفيذ، يعمل من الرياض
                    منذ 2017، في السبا والصالونات والمحلات والمطاعم والمكاتب الإدارية والمساحات
                    السكنية. ما تجده في <Link href="/blog">المدونة</Link> وفي{" "}
                    <Link href="/services/areas">صفحات الخدمة</Link> هو حصيلة هذا العمل.
                  </p>
                  <p>
                    <strong>{BRAND.groupAr}</strong> — المجموعة التي ينتمي إليها الاستوديو، وموقعها{" "}
                    <a href={GREEN_ZONE_URL} target="_blank" rel="noopener">
                      <bdi className="latin">green-zone1.com</bdi>
                    </a>
                    .
                  </p>
                </section>

                <section className="art-sec">
                  <h2 className="prose-h2">لماذا يهمّك من يقود الجهة التي تتعاقد معها؟</h2>
                  <p>
                    في التصميم الداخلي يُفصل عادةً بين من يرسم ومن ينفّذ، فتقع المسؤولية في الفراغ
                    بينهما: المكتب يقول إنّ التنفيذ خالف الرسم، والمقاول يقول إنّ الرسم لم يكن
                    قابلاً للتنفيذ. ومن يدفع الفرق هو صاحب المشروع.
                  </p>
                  <p>
                    لواء كونسبت يحمل الطرفين معاً — التصميم والتنفيذ — تحت إدارة واحدة، فيبقى أمام
                    العميل طرف واحد يُسأل. هذا ليس وعداً بنتيجة، بل وصف لكيفية ترتيب المسؤولية. وما
                    يخصّ مشروعك تحديداً — نطاقه وما يشمله وما لا يشمله — يُحدَّد في عقده، لا في صفحة
                    عامّة.
                  </p>
                  <p>
                    وإن أردت أن ترتّب فكرتك قبل أيّ محادثة،{" "}
                    <Link href="/saud">تحدّث مع سعود</Link>، أو اقرأ{" "}
                    <Link href="/faq">الأسئلة الشائعة</Link>.
                  </p>
                </section>

                <section className="art-sec">
                  <h2 className="prose-h2">ما الذي ينشره الاستوديو تحت إشرافه؟</h2>
                  <p>
                    كل دليل تنفيذي على هذا الموقع يصدر باسم الاستوديو، تحت إشراف تحريري من الرئيس
                    التنفيذي. وهذا يعني شيئاً محدّداً: لا يُنشر رقم لا يمكن إثباته، ولا سعر ولا مدّة
                    تنفيذ مجرّدة عن مشروع بعينه، ولا اسم عميل بغير إذنه.
                  </p>
                  <p>
                    السعر والمدّة ليسا سرّاً، لكنّهما لا يُقالان صادقَين خارج سياق المساحة ومواصفاتها.
                    لذلك يُحالان دائماً إلى محادثة تخصّك.
                  </p>
                </section>

                <aside className="notice">
                  <p>
                    <strong>هذه الصفحة تذكر ما أُكِّد فقط.</strong> السيرة المهنية التفصيلية، والمؤهّلات،
                    وسنوات الخبرة، والعضويات المهنية، وحسابات التواصل الرسمية — لم تُنشر هنا لأنّها لم
                    تُزوَّد بعد. <bdi>[يحتاج تأكيد من العميل]</bdi>
                  </p>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <h2 className="prose-h2 reveal">تواصل مع الفريق</h2>
            <p>
              اكتب نوع المشروع ومدينته ومساحته التقريبية، ويصلك ردّ من فريق لواء كونسبت.
            </p>
            <ConsultCta subject="تواصل من صفحة الرئيس التنفيذي" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
    </>
  );
}
