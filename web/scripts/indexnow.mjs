/* IndexNow — يُخطر محرّكات البحث بالصفحات الجديدة والمعدَّلة فور نشرها،
   بدل انتظار الزحف. بروتوكول واحد يصل إلى Bing وYandex وSeznam وNaver
   معاً. جوجل ليست من المشاركين فيه: فهرستها تمرّ عبر Search Console.

   التشغيل:  node scripts/indexnow.mjs            (كل روابط خريطة الموقع)
             node scripts/indexnow.mjs /about/ceo /en/about/ceo   (روابط بعينها)

   المفتاح ملفّ نصّي في public/ يحمل اسمه نفسه، وهو ما تتحقّق به
   المحرّكات من ملكيّة النطاق. لا يُغيَّر إلا إذا سُرِّب. */

const HOST = "www.liwa1.com";
const KEY = "f8016b93e0d97279b7e7b81a30fc6b9a";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10000; // أقصى ما يقبله البروتوكول في طلب واحد

async function fromSitemap() {
  const out = new Set();
  for (const sm of ["sitemap.xml", "sitemap-images.xml"]) {
    const res = await fetch(`https://${HOST}/${sm}`);
    if (!res.ok) continue;
    const xml = await res.text();
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.add(m[1].trim());
  }
  return [...out];
}

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => (p.startsWith("http") ? p : `https://${HOST}${p.startsWith("/") ? p : `/${p}`}`))
  : await fromSitemap();

if (!urlList.length) {
  console.error("لا روابط للإرسال.");
  process.exit(1);
}

console.log(`الروابط: ${urlList.length}`);

for (let i = 0; i < urlList.length; i += BATCH) {
  const urlList_ = urlList.slice(i, i + BATCH);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: urlList_,
    }),
  });
  const body = await res.text();
  console.log(`دفعة ${i / BATCH + 1}: ${urlList_.length} رابطاً — ${res.status} ${res.statusText} ${body || ""}`);
}
