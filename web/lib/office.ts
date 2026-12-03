/**
 * Banner imagery for the articles only.
 *
 * These are interior renders of a studio environment, supplied by the client
 * for use as article banners. They are deliberately kept out of `portfolio.ts`:
 * nothing here may appear under «مشاريعنا» or «أعمال منفّذة», and no alt text
 * claims a delivered project.
 */
export type OfficeShot = { stem: string; alt: string };

export const OFFICE: OfficeShot[] = [
  { stem: "studio-floor",     alt: "مساحة عمل مفتوحة بطاولات خشبية وإضاءة خطية ولوحات مواد على الجدار" },
  { stem: "meeting-room",     alt: "غرفة اجتماعات بطاولة رخامية وجدار خشبي مضلّع خلف شاشة عرض" },
  { stem: "director-office",  alt: "مكتب تنفيذي بتكسية خشب جوز داكن وإضاءة مخفية في الرفوف" },
  { stem: "lounge-materials", alt: "صالة انتظار بأريكة منحنية ورفوف عيّنات رخام وخشب ونسيج" },
  { stem: "entrance-hall",    alt: "مدخل زجاجي بأشجار زيتون وممر بإضاءة خطية في السقف" },
  { stem: "signage-wall",     alt: "جدار استقبال بتشطيب أسمنتي وإضاءة خلفية دافئة" },
  { stem: "reception",        alt: "كاونتر استقبال من الرخام الأبيض بإضاءة مخفية من الأسفل" },
];

/** A stable pick per slug, so an article keeps the same banner between builds. */
export function officeFor(slug: string): OfficeShot {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return OFFICE[h % OFFICE.length];
}
