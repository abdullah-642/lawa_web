import Link from "next/link";
import { Wordmark } from "./wordmark";
import { BRAND, SOCIAL, waLink } from "@/lib/site";
import { ABOUT } from "@/lib/content";
import { GREEN_ZONE_URL } from "@/lib/people";
import { InstagramMark, WhatsAppMark, PinMark, PhoneMark, DocMark } from "./icons";

const MARK = { instagram: InstagramMark, whatsapp: WhatsAppMark } as const;

export function SiteFooter({
  columns,
  rights,
  en = false,
}: {
  columns: { title: string; links: { href: string; label: string }[] }[];
  rights: string;
  en?: boolean;
}) {
  const t = en
    ? { about: "About", contact: "Contact", follow: "Follow", base: "Based in",
        phone: "Phone", cr: "Commercial registration", home: "/en" }
    : { about: "عن لواء كونسبت", contact: "التواصل", follow: "تابعنا", base: "مقر العمل",
        phone: "الهاتف", cr: "السجل التجاري", home: "/" };

  const blurb = en
    ? "Liwa Concept Design is a specialist brand within Green Zone Group, providing interior design and fit-out services for commercial and residential projects across Saudi Arabia since 2017."
    : ABOUT.body;

  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot-top">
          <div className="foot-id">
            <Link href={t.home} className="foot-logo" aria-label={en ? BRAND.nameEn : BRAND.nameAr}>
              <Wordmark title={en ? BRAND.nameEn : BRAND.nameAr} width={168} />
            </Link>
            <p className="foot-blurb">{blurb}</p>
            <p className="foot-cr">
              <DocMark />
              <span>
                {t.cr} <bdi className="latin">{BRAND.cr}</bdi>
              </span>
            </p>
          </div>
        </div>

        <div className="foot-cols">
          <div className="foot-facts">
            <p className="foot-head">{t.contact}</p>
            <ul>
              <li>
                <PinMark />
                <span>{en ? BRAND.cityEn : BRAND.cityAr}</span>
              </li>
              <li>
                <PhoneMark />
                <a href={`tel:+966${BRAND.phone.slice(1)}`}>
                  <bdi className="latin">{BRAND.phoneIntl}</bdi>
                </a>
              </li>
            </ul>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="foot-head">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="foot-social">
            <p className="foot-head">{t.follow}</p>
            <ul>
              {SOCIAL.map((s) => {
                const Mark = MARK[s.key];
                return (
                  <li key={s.key}>
                    {/* the accessible name has to contain the visible handle,
                        or voice control cannot address the link by what it reads */}
                    <a
                      href={s.href ?? waLink(en ? "en" : "ar")}
                      target="_blank"
                      rel="noopener"
                      aria-label={`${en ? s.labelEn : s.label} ${s.handle}`}
                    >
                      <Mark size={18} />
                      <bdi className="latin">{s.handle}</bdi>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* الحقوق لمجموعة غرين زون، واسمها يقود إلى موقعها.
            خارجيّ فيحمل rel="noopener"، ولا يحمل nofollow: الجهتان
            واحدة، والرابط إقرارُ ملكيّة لا إعلان. */}
        <p className="foot-rights">
          {rights} {en ? "to" : "لدى"}{" "}
          <a href={GREEN_ZONE_URL} target="_blank" rel="noopener">
            {en ? BRAND.groupEn : BRAND.groupAr}
          </a>{" "}
          · <bdi className="latin">{BRAND.nameEn}</bdi>
        </p>
      </div>
    </footer>
  );
}
