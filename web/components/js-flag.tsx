/* ── صنف «js» قبل أوّل رسم ────────────────────────────────────
   كان يُضاف من داخل useEffect بعد أن تصل المكتبات، أي بعد الرسم:
   فتُرسم العناصر ظاهرة، ثم يصل الصنف فتختفي، ثم تعود بالانتقال —
   ومضة كانت تُرى على الاتصال البطيء وهي أسوأ من غياب الحركة كلّها.
   هنا يُنفَّذ السطر قبل أن يُرسم شيء.
   وهو داخل try: متصفّح بلا matchMedia يبقى بلا صنف، فتظهر الصفحة
   كاملةً ساكنة — وذلك هو السلوك الصحيح لا تعطّلاً. */
const FLAG =
  "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)" +
  "document.documentElement.classList.add('js')}catch(e){}";

export function JsFlag() {
  return <script dangerouslySetInnerHTML={{ __html: FLAG }} />;
}
