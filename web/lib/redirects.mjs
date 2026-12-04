/**
 * One rule covers all 215 legacy paths: every live URL except "/" ends in
 * ".html", and every new URL is the same path without it. A single
 * permanent redirect, one hop, no table of 215 lines to drift out of date.
 *
 * Deliberately excluded: googlef15c60a37abf000f.html — the Google
 * verification file must keep serving itself at its own path.
 */
export async function redirects() {
  return [
    /* «دراسة لواء الفورية» حُذفت. مسارها كان مفهرساً ومربوطاً من
       الشريط والتذييل والرئيسية، فيُحوَّل إلى «تحدّث مع سعود» بدل أن
       يصير 404: الزائر يصل إلى أقرب شيء يطلبه، والرابط لا يُهدر. */
    { source: "/liwa-study", destination: "/saud", permanent: true },
    { source: "/en/liwa-study", destination: "/en/saud", permanent: true },
    {
      source: "/:path((?!googlef15c60a37abf000f).*)\.html",
      destination: "/:path",
      permanent: true,
    },
  ];
}
