import Link from "next/link";
import { CEO } from "@/lib/people";
import { BRAND } from "@/lib/site";

/**
 * السطر الذي يحمل اسم الرئيس التنفيذي في كل مقالة.
 *
 * «إشراف تحريري» لا «بقلم»: المقالات من تحرير الاستوديو، ولا يُنسب
 * إلى شخص نصٌّ لم يكتبه. الصورة صغيرة ومؤجَّلة التحميل، فهي تقع
 * تحت الطيّة ولا تنافس صورة المقالة على LCP — و256px هي ضعف المقاس
 * المعروض، أي ما تحتاجه شاشة بكثافة مضاعفة ولا شيء فوقه.
 */
export function CeoByline({ en = false }: { en?: boolean }) {
  const name = en ? CEO.nameEn : CEO.nameAr;
  const role = en ? CEO.roleEn : CEO.roleAr;
  const of = en ? `${BRAND.nameEn} · Green Zone` : `${BRAND.nameAr} · ${BRAND.groupAr}`;
  const label = en ? "Editorial oversight" : "إشراف تحريري";
  const href = en ? CEO.pathEn : CEO.pathAr;
  return (
    <aside className="byline reveal">
      <Link href={href} className="byline-face" tabIndex={-1} aria-hidden="true">
        <picture>
          <source type="image/avif" srcSet="/team/ahmed-alkindi-256.avif" />
          <source type="image/webp" srcSet="/team/ahmed-alkindi-256.webp" />
          <img
            src="/team/ahmed-alkindi-256.jpg"
            alt=""
            width={256}
            height={455}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </Link>
      <div className="byline-txt">
        <p className="byline-label">{label}</p>
        <p className="byline-name">
          <Link href={href}>{name}</Link>
        </p>
        <p className="byline-role">
          {role} — {of}
        </p>
      </div>
    </aside>
  );
}
