import { waLink } from "@/lib/site";
import { WhatsAppMark } from "./icons";

/**
 * زرّ «استشارة مجانية»: أخضر الواتساب بعلامته، وهو الزرّ الوحيد
 * الذي يفتح المحادثة في الموقع كلّه — في الخدمات والمقالات معاً.
 *
 * كان بلون العلامة البرونزي، فلم يكن يُقرأ كزرّ واتساب إلا بعد
 * الضغط. والأخضر هنا ليس #25D366 بل `--wa`، وهو الأخضر الذي
 * يقيس الرمز الأبيض عليه 5.02 ويحتفظ بحدّ 4.39 مع الصفحة.
 *
 * `subject` سياقٌ يُلحق بالتحيّة لا يستبدلها: الفريق يفتح المحادثة
 * وقد عرف أيّ صفحة ضُغط الزرّ فيها.
 */
export function ConsultCta({
  subject,
  label,
  size = "lg",
  lang = "ar",
}: {
  subject?: string;
  label?: string;
  size?: "lg" | "md";
  lang?: "ar" | "en";
}) {
  const text = label ?? (lang === "en" ? "Free consultation" : "استشارة مجانية");
  const context = subject
    ? lang === "en"
      ? `About: ${subject}`
      : `بخصوص: ${subject}`
    : undefined;

  return (
    <a
      className={"btn btn-wa" + (size === "lg" ? " btn-lg" : "")}
      href={waLink(lang, context)}
      target="_blank"
      rel="noopener"
    >
      <WhatsAppMark size={18} />
      {text}
    </a>
  );
}
