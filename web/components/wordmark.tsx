/* ── الشعار يُرسم داخل الصفحة لا كصورة ───────────────────────────
   كان يُحمَّل بـ<img src="/brand/logo.svg">. وSVG داخل <img> يُرسم في
   مستند معزول لا يصل إلى خطوط الصفحة: فكلمة «Liwa» — وهي مكتوبة
   نصّاً حيّاً لا مساراً — كانت تُرسم بـTimes New Roman على كلّ زائر،
   لا بـCormorant Garamond التي هي خطّ العلامة. وسطر
   «CONCEPT DESIGN» كان 22 وحدة في صندوق 220، أي 2.4px عند عرض
   الشريط: لطخة لا تُقرأ. فحُذف من القفل الصغير — ما لا يُقرأ ليس
   جزءاً من الهوية، هو ضوضاء — وبقي القفل الكامل لمن يحتاجه.
   الرسم هنا سطريّ، فيرث خطّ الصفحة ولونها، ولا يكلّف طلباً. */
export function Wordmark({
  className,
  title,
  width = 132,
}: {
  className?: string;
  title: string;
  width?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="20 20 515 172"
      width={width}
      height={Math.round((width * 172) / 515)}
      role="img"
      aria-label={title}
      focusable="false"
    >
      {/* الخطّ يُمرَّر عبر style لا عبر سمة font-family: السمة تأخذ
          قيمة حرفية ولا تُحلّ فيها var()، فكان الاسم يختفي تماماً.
          وdirection: ltr ليست زينة: الوثيقة rtl و<text> يرثها، فصار
          x=30 حافّةَ البدء اليمنى وامتدّت «Liwa» إلى x=−250 — خارج
          الإطار كلّه. قيس الصندوق فظهر السبب. */}
      <text
        x="30"
        y="150"
        style={{
          fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
          fontSize: 148,
          fontWeight: 500,
          letterSpacing: "-2px",
          direction: "ltr",
        }}
        fill="currentColor"
      >
        Liwa
      </text>
      {/* النقطة مثلّث، كما في الشعار الأصلي */}
      <path d="M348 136 L368 146 L348 156 Z" fill="currentColor" />
      {/* العلامة: لوحان بحافّتين رأسيّتين وشقّ ضوء بينهما، بالهندسة
          المقيسة من الشعار الأصلي (229 × 491). */}
      <g transform="translate(450, 28) scale(0.31772)" fill="currentColor">
        <path d="M0 0 L100 34 L100 324 L0 268 Z" />
        <path d="M125 64 L229 116 L229 434 L125 491 Z" />
      </g>
    </svg>
  );
}
