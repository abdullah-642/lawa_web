import { officeFor } from "@/lib/office";

/**
 * The band that sits between an article's head and its first paragraph.
 * Not a portfolio frame: it carries no project name and no caption.
 *
 * كانت تُقدَّم JPEG وحدها: 306KB للصورة الواحدة على الشاشة الكبيرة،
 * و126KB على الصغيرة، في كلّ مقالة من مقالات الموقع الـ186. وهي لا
 * تمرّ بـnext/image فلم يكن أحد يُحوّلها. الآن AVIF أوّلاً — أصغر
 * بـ62٪ مقيسة على الأربع عشرة صورة — ثم WebP ثم JPEG لمن لا يقرأهما.
 */
export function OfficeBanner({ slug }: { slug: string }) {
  const shot = officeFor(slug);
  const set = (ext: string) =>
    `/office/${shot.stem}-960.${ext} 960w, /office/${shot.stem}-1600.${ext} 1600w`;
  const sizes = "(max-width: 64rem) 100vw, 1100px";
  return (
    <div className="banner">
      <picture>
        <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
        <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
        <img
          src={`/office/${shot.stem}-1600.jpg`}
          srcSet={set("jpg")}
          sizes={sizes}
          alt={shot.alt}
          width={1600}
          height={905}
          /* قياساً على 390×844 و1440×844: أعلى هذه الصورة 257px
             و318px — فوق الطيّة في كل مقالة من 186، وهي أكبر عنصر
             فيها، أي عنصر LCP. التأجيل كان يؤخّره بلا مقابل. */
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </div>
  );
}
