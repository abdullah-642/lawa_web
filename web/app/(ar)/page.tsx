import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/hero";
import { About } from "@/components/sections/about";
import { Expertise } from "@/components/sections/expertise";
import { Gallery } from "@/components/sections/gallery";
import { Method } from "@/components/sections/method";
import { Vision } from "@/components/sections/vision";
import { Clients } from "@/components/sections/clients";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/json-ld";
import { page } from "@/lib/pages";
import { jsonLd } from "@/lib/meta";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";

export default function Home() {
  // the ten structured-data blocks the live home page already carries
  const p = page("index.html")!;

  return (
    <>
      <JsonLd blocks={jsonLd(p)} />
      <SiteHeader
        nav={NAV_AR}
        cta={{ href: "#contact", label: "احجز استشارتك" }}
        wordmarkAlt={BRAND.nameAr}
        /* الرئيسية وحدها تضع الشريط فوق وسائط داكنة */
        overMedia
      />

      <main id="main">
        <Hero
          kicker={BRAND.foundedAr}
          /* H1 text unchanged from the live site — it is SEO-locked */
          lines={["نبني للمكان حضوره."]}
          sub="نصمّم وننفّذ مشاريع سبا والصالونات والمطاعم والمكاتب في المملكة، بعناية تبدأ من أول خط في المخطط وتنتهي عند آخر تفصيلة في التسليم."
          primary={{ href: "#contact", label: "احجز استشارتك" }}
          secondary={{
            href: "/liwa-study",
            label: (
              <>
                دراسة لواء الفورية <bdi>Ai</bdi>
              </>
            ),
          }}
          /* temporary: a real photograph of a delivered project stands in
             for the hero video until the generation is approved */
          poster="/projects/spa-entrance-arches-1600.jpg"
          posterAlt="مدخل سبا منفَّذ بأقواس وقباب جصّية وإضاءة جدارية دافئة"
        />

        {/* order: who we are, what we do, proof, how, who for, why, talk */}
        <About />
        <Expertise />
        <Gallery />
        <Method />
        <Clients />
        <Vision />
        <Contact />
      </main>

      <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
    </>
  );
}
