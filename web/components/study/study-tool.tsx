"use client";

import Image from "next/image";
import { Wordmark } from "@/components/wordmark";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { computeStudy, defaultServices, servicesFor } from "@/lib/study/calc.ts";
import {
  AREA,
  CHARACTERS,
  CITIES,
  GRADES,
  METHOD,
  TYPES,
  type CharacterKey,
  type Grade,
  type Lang,
  type ProjectType,
} from "@/lib/study/config.ts";
import { fallbackReading, modelFacts, whatsappText } from "@/lib/study/text.ts";
import { PlanSvg } from "./plan-svg";
import { BRAND, WHATSAPP } from "@/lib/site";

const T = {
  ar: {
    banner:
      "تصوّر توقعي: الأرقام والتوزيع تقديرية لتقريب الصورة، وليست دراسة هندسية ولا عرض سعر. للدراسة الدقيقة تواصل مع فريق لواء عبر واتساب",
    panel: "مدخلات المشروع",
    type: "نوع المشروع",
    area: "المساحة",
    grade: "الفئة",
    services: "الأقسام المطلوبة",
    character: "الطابع",
    city: "المدينة",
    name: "اسم المشروع (اختياري)",
    namePh: "يظهر على الغلاف فقط",
    print: "حمّل الملف PDF",
    alertTitle: "تنبيه",
    alertBody:
      "المعلومات والأرقام في هذا الملف ليست دقيقة ولا نهائية. هي تقديرات مولّدة بأحدث تقنيات الذكاء الاصطناعي الخاصة بلواء كونسبت، الغرض منها تقريب الصورة لا اعتمادها. وللحصول على معلومات دقيقة ودراسة معتمدة، تواصل معنا عبر واتساب.",
    alertShort: "أرقام تقديرية مولّدة بالذكاء الاصطناعي، غير دقيقة ولا نهائية — للمعلومات الدقيقة تواصل عبر واتساب",
    footPhone: "هاتف",
    footMail: "البريد",
    footSite: "الموقع",
    footAddr: "العنوان",
    footCr: "س.ت",
    wa: "أرسل التصوّر عبر واتساب",
    stamp: "تصوّر توقعي، غير نهائي",
    cover: "تصوّر مبدئي",
    sheet: (n: number) => `لوح ${n} من 5`,
    date: "التاريخ",
    p2: "التوزيع المتوقّع",
    p3: "الأرقام المتوقّعة",
    p4: "الطابع والتجربة",
    p5: "الخطوة التالية",
    tblZone: "القسم",
    tblCount: "العدد",
    tblArea: "المساحة التقريبية",
    tblShare: "الحصة",
    unitM: "م²",
    total: "المجموع",
    unfit: "لا تتسع له المساحة",
    reading: "قراءة لواء",
    palette: "لوحة المواد",
    journey: "رحلة الضيف",
    method: "منهجية لواء",
    earlyWarn: "تنبيهات هندسية مبكّرة",
    next: "للدراسة الدقيقة",
    nextBody:
      "الأرقام أعلاه تقرّب الصورة ولا تحسمها. الدراسة الدقيقة تبدأ بزيارة الموقع وقراءة قيوده ومتطلبات التشغيل. تواصل مع فريق لواء على واتساب لنبدأ.",
    waBtn: "تواصل على واتساب",
    loading: "تُكتب الآن…",
  },
  en: {
    banner:
      "Predicted concept: the figures and distribution are estimates meant to bring the picture closer. This is not an engineering study and not a quotation. For the precise study, contact the Liwa team on WhatsApp",
    panel: "Project inputs",
    type: "Project type",
    area: "Area",
    grade: "Class",
    services: "Zones required",
    character: "Character",
    city: "City",
    name: "Project name (optional)",
    namePh: "Appears on the cover only",
    print: "Download as PDF",
    alertTitle: "Notice",
    alertBody:
      "The figures in this file are neither exact nor final. They are estimates produced with Liwa Concept's own AI, meant to bring the picture closer, not to be relied upon. For accurate information and an approved study, contact us on WhatsApp.",
    alertShort:
      "AI-generated estimates, neither exact nor final — for accurate figures, contact us on WhatsApp",
    footPhone: "Phone",
    footMail: "Email",
    footSite: "Web",
    footAddr: "Address",
    footCr: "CR",
    wa: "Send the concept on WhatsApp",
    stamp: "Predicted concept, not final",
    cover: "Preliminary concept",
    sheet: (n: number) => `Sheet ${n} of 5`,
    date: "Date",
    p2: "Predicted distribution",
    p3: "Predicted figures",
    p4: "Character and experience",
    p5: "Next step",
    tblZone: "Zone",
    tblCount: "Count",
    tblArea: "Approx. area",
    tblShare: "Share",
    unitM: "m²",
    total: "Total",
    unfit: "Does not fit the area",
    reading: "Liwa's reading",
    palette: "Material palette",
    journey: "The guest journey",
    method: "The Liwa method",
    earlyWarn: "Early engineering notes",
    next: "For the precise study",
    nextBody:
      "The figures above bring the picture closer; they do not settle it. The precise study begins with a site visit and a reading of its constraints and the operating brief. Contact the Liwa team on WhatsApp to begin.",
    waBtn: "Chat on WhatsApp",
    loading: "Writing…",
  },
} as const;

export function StudyTool({ lang }: { lang: Lang }) {
  const t = T[lang];
  const uid = useId();

  const [type, setType] = useState<ProjectType>("spa-women");
  const [area, setArea] = useState<number>(AREA.preset);
  const [grade, setGrade] = useState<Grade>("luxury");
  const [services, setServices] = useState<string[]>(() => defaultServices("spa-women"));
  const [character, setCharacter] = useState<CharacterKey>("warm-moroccan");
  const [city, setCity] = useState<string>(CITIES[0][lang]);
  const [name, setName] = useState<string>("");

  const available = useMemo(() => servicesFor(type), [type]);

  /* تغيير النوع يبدّل قائمة الأقسام، فتعود إلى افتراضي نوعه */
  const onType = (next: ProjectType) => {
    setType(next);
    setServices(defaultServices(next));
  };

  const result = useMemo(
    () => computeStudy({ type, area, grade, services, character, city, name: name.trim() || undefined }),
    [type, area, grade, services, character, city, name]
  );

  /* ── قراءة لواء: نص قاعدي فوراً، ثم نص النموذج إن وصل ──────── */
  const base = useMemo(() => fallbackReading(result, lang), [result, lang]);
  const [paras, setParas] = useState<string[]>(base);
  const [pending, setPending] = useState(false);
  const seq = useRef(0);

  useEffect(() => {
    setParas(base);
    const mine = (seq.current += 1);
    const id = setTimeout(async () => {
      setPending(true);
      try {
        const res = await fetch("/api/study-note", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          /* لا اسم مشروع هنا: modelFacts تنتقي النوع والمساحة
             والمدينة والفئة والطابع ونتائج الحساب فقط. */
          body: JSON.stringify({ lang, facts: modelFacts(result, lang) }),
        });
        const j = await res.json();
        if (mine === seq.current && j?.ok && Array.isArray(j.paras) && j.paras.length) {
          setParas(j.paras);
        }
      } catch {
        /* الزائر لا يرى خطأً: النص القاعدي معروض أصلاً */
      } finally {
        if (mine === seq.current) setPending(false);
      }
    }, 900);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, lang]);

  const chosenChar = CHARACTERS.find((c) => c.key === character)!;
  const typeDef = TYPES.find((x) => x.key === type)!;
  const today = new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-nu-latn" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappText(result, lang))}`;

  const toggle = (key: string) =>
    setServices((s) => (s.includes(key) ? s.filter((k) => k !== key) : [...s, key]));

  return (
    <div className="study">
      <p className="study-banner" role="note">
        {t.banner}
      </p>

      <div className="study-grid">
        {/* ─── لوحة التحكّم ─────────────────────────────────── */}
        <form className="study-panel" aria-label={t.panel} onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>{t.type}</legend>
            <div className="chips">
              {TYPES.map((x) => (
                <label key={x.key} className="chip">
                  <input
                    type="radio"
                    name={`${uid}-type`}
                    value={x.key}
                    checked={type === x.key}
                    onChange={() => onType(x.key)}
                  />
                  <span>{x.label[lang]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <label htmlFor={`${uid}-area`}>{t.area}</label>
            </legend>
            <div className="area-row">
              <input
                id={`${uid}-area`}
                type="range"
                min={AREA.min}
                max={AREA.max}
                step={AREA.step}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
              />
              <output htmlFor={`${uid}-area`} className="area-out">
                <bdi className="latin">{area}</bdi> {t.unitM}
              </output>
            </div>
          </fieldset>

          <fieldset>
            <legend>{t.grade}</legend>
            <div className="chips">
              {GRADES.map((g) => (
                <label key={g.key} className="chip">
                  <input
                    type="radio"
                    name={`${uid}-grade`}
                    value={g.key}
                    checked={grade === g.key}
                    onChange={() => setGrade(g.key)}
                  />
                  <span>{g.label[lang]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{t.services}</legend>
            <div className="chips">
              {available.map((s) => (
                <label key={s.key} className="chip">
                  <input
                    type="checkbox"
                    checked={services.includes(s.key)}
                    onChange={() => toggle(s.key)}
                  />
                  <span>{s.label[lang]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{t.character}</legend>
            <div className="chips">
              {CHARACTERS.map((c) => (
                <label key={c.key} className="chip">
                  <input
                    type="radio"
                    name={`${uid}-char`}
                    value={c.key}
                    checked={character === c.key}
                    onChange={() => setCharacter(c.key)}
                  />
                  <span>{c.label[lang]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor={`${uid}-city`}>{t.city}</label>
            <select id={`${uid}-city`} value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => (
                <option key={c.en} value={c[lang]}>
                  {c[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor={`${uid}-name`}>{t.name}</label>
            <input
              id={`${uid}-name`}
              type="text"
              value={name}
              maxLength={60}
              placeholder={t.namePh}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="study-actions">
            <button type="button" className="btn btn-accent" onClick={() => window.print()}>
              {t.print}
            </button>
            <a className="btn" href={waHref} rel="noopener" target="_blank">
              {t.wa}
            </a>
          </div>
        </form>

        {/* ─── الملف: خمسة ألواح ───────────────────────────── */}
        <div className="study-file" aria-live="polite">
          {/* 1 — الغلاف */}
          <article className="sheet sheet-cover">
            <header className="sheet-head">
              <Wordmark
                className="sheet-mark"
                title={lang === "ar" ? BRAND.nameAr : BRAND.nameEn}
                width={160}
              />
              <span className="sheet-no">{t.sheet(1)}</span>
            </header>
            <div className="cover-body">
              <p className="cover-kicker">{t.cover}</p>
              <h2 className="cover-title">
                {name.trim() || `${typeDef.label[lang]} — ${city}`}
              </h2>
              <dl className="cover-facts">
                <div>
                  <dt>{t.type}</dt>
                  <dd>{typeDef.label[lang]}</dd>
                </div>
                <div>
                  <dt>{t.area}</dt>
                  <dd>
                    <bdi className="latin">{result.area}</bdi> {t.unitM}
                  </dd>
                </div>
                <div>
                  <dt>{t.grade}</dt>
                  <dd>{GRADES.find((g) => g.key === grade)!.label[lang]}</dd>
                </div>
                <div>
                  <dt>{t.character}</dt>
                  <dd>{chosenChar.label[lang]}</dd>
                </div>
                <div>
                  <dt>{t.city}</dt>
                  <dd>{city}</dd>
                </div>
                <div>
                  <dt>{t.date}</dt>
                  <dd>
                    <bdi className="latin">{today}</bdi>
                  </dd>
                </div>
              </dl>
              <p className="cover-stamp">{t.stamp}</p>

              {/* التنبيه الأحمر: على الغلاف كاملاً، وسطراً واحداً في ذيل
                  كل ورقة. القارئ قد يصل إلى اللوح الثالث وحده في رسالة
                  مُعاد إرسالها، فالتنبيه لا يجوز أن يسكن ورقة واحدة. */}
              <aside className="print-alert" role="note">
                <strong>{t.alertTitle}</strong>
                <p>{t.alertBody}</p>
                <a className="print-alert-wa" href={waHref} rel="noopener" target="_blank">
                  <bdi className="latin">{BRAND.phoneIntl}</bdi>
                </a>
              </aside>
            </div>
          </article>

          {/* 2 — التوزيع المتوقّع */}
          <article className="sheet">
            <header className="sheet-head">
              {/* ترويسة كل لوح: العلامة على كلّ ورقة لا على الغلاف وحده —
                  اللوح يُعاد إرساله مفرداً فيجب أن يُعرف صاحبه منه. */}
              <Wordmark
                className="sheet-mark sheet-mark-sm"
                title={lang === "ar" ? BRAND.nameAr : BRAND.nameEn}
                width={104}
              />
              <h2 className="sheet-title">{t.p2}</h2>
              <span className="sheet-no">{t.sheet(2)}</span>
            </header>
            <PlanSvg zones={result.zones} lang={lang} />
            <table className="study-table">
              <caption className="sr-only">{t.p2}</caption>
              <thead>
                <tr>
                  <th scope="col">{t.tblZone}</th>
                  <th scope="col">{t.tblCount}</th>
                  <th scope="col">{t.tblArea}</th>
                  <th scope="col">{t.tblShare}</th>
                </tr>
              </thead>
              <tbody>
                {result.zones.map((z) => (
                  <tr key={z.key}>
                    <th scope="row">{z.label[lang]}</th>
                    <td className="num">{z.count}</td>
                    <td className="num">
                      {z.area} {t.unitM}
                    </td>
                    <td className="num">{Math.round(z.share * 100)}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">{t.total}</th>
                  <td className="num">—</td>
                  <td className="num">
                    {result.total} {t.unitM}
                  </td>
                  <td className="num">100%</td>
                </tr>
              </tfoot>
            </table>
          </article>

          {/* 3 — الأرقام المتوقّعة */}
          <article className="sheet">
            <header className="sheet-head">
              {/* ترويسة كل لوح: العلامة على كلّ ورقة لا على الغلاف وحده —
                  اللوح يُعاد إرساله مفرداً فيجب أن يُعرف صاحبه منه. */}
              <Wordmark
                className="sheet-mark sheet-mark-sm"
                title={lang === "ar" ? BRAND.nameAr : BRAND.nameEn}
                width={104}
              />
              <h2 className="sheet-title">{t.p3}</h2>
              <span className="sheet-no">{t.sheet(3)}</span>
            </header>
            <ul className="kpis">
              {result.indicators.map((i) => (
                <li key={i.key}>
                  <p className="kpi-label">{i.label[lang]}</p>
                  <p className="kpi-value">
                    ≈ <bdi className="latin">{i.lo === i.hi ? i.lo : `${i.lo} – ${i.hi}`}</bdi>
                  </p>
                  <p className="kpi-unit">{i.unit[lang]}</p>
                </li>
              ))}
            </ul>

            {result.unfitted.length > 0 && (
              <aside className="study-warn">
                <h3>{t.unfit}</h3>
                <ul>
                  {result.unfitted.map((u) => (
                    <li key={u.key}>{u.label[lang]}</li>
                  ))}
                </ul>
              </aside>
            )}

            <section className="reading">
              <h3>
                {t.reading}
                {pending && <span className="reading-pending"> · {t.loading}</span>}
              </h3>
              {paras.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          </article>

          {/* 4 — الطابع والتجربة */}
          <article className="sheet">
            <header className="sheet-head">
              {/* ترويسة كل لوح: العلامة على كلّ ورقة لا على الغلاف وحده —
                  اللوح يُعاد إرساله مفرداً فيجب أن يُعرف صاحبه منه. */}
              <Wordmark
                className="sheet-mark sheet-mark-sm"
                title={lang === "ar" ? BRAND.nameAr : BRAND.nameEn}
                width={104}
              />
              <h2 className="sheet-title">{t.p4}</h2>
              <span className="sheet-no">{t.sheet(4)}</span>
            </header>
            <p className="sheet-lead">{chosenChar.blurb[lang]}</p>

            <h3 className="sheet-h3">{t.palette}</h3>
            <ul className="swatches">
              {chosenChar.palette.map((p) => (
                <li key={p.swatch}>
                  <span className="swatch" style={{ background: p.swatch }} aria-hidden="true" />
                  <span>{p.name[lang]}</span>
                </li>
              ))}
            </ul>

            <ul className="char-shots">
              {chosenChar.images.map((im) => (
                <li key={im.src}>
                  <Image
                    src={`/projects/${im.src}-800.jpg`}
                    alt={im.alt[lang]}
                    width={800}
                    height={533}
                    sizes="(max-width: 700px) 92vw, 380px"
                    /* لا تحميل كسول هنا: الملفّ يُطبع كاملاً دفعةً
                       واحدة، والصورتان أسفل الشاشة فلا يبلغهما
                       التحميل الكسول قبل الطباعة — خرجتا إطارين
                       فارغين في ملفّ مُخرَج فعلاً. */
                    loading="eager"
                  />
                </li>
              ))}
            </ul>

            <h3 className="sheet-h3">{t.journey}</h3>
            <ol className="journey">
              {typeDef.journey.map((j) => (
                <li key={j.en}>{j[lang]}</li>
              ))}
            </ol>
          </article>

          {/* 5 — الخطوة التالية */}
          <article className="sheet">
            <header className="sheet-head">
              {/* ترويسة كل لوح: العلامة على كلّ ورقة لا على الغلاف وحده —
                  اللوح يُعاد إرساله مفرداً فيجب أن يُعرف صاحبه منه. */}
              <Wordmark
                className="sheet-mark sheet-mark-sm"
                title={lang === "ar" ? BRAND.nameAr : BRAND.nameEn}
                width={104}
              />
              <h2 className="sheet-title">{t.p5}</h2>
              <span className="sheet-no">{t.sheet(5)}</span>
            </header>

            <h3 className="sheet-h3">{t.method}</h3>
            <ol className="method">
              {METHOD.map((m) => (
                <li key={m.title.en}>
                  <h4>{m.title[lang]}</h4>
                  <p>{m.body[lang]}</p>
                </li>
              ))}
            </ol>

            <h3 className="sheet-h3">{t.earlyWarn}</h3>
            <ul className="bullets">
              {[...result.warnings, ...result.notes].map((w) => (
                <li key={w.en}>{w[lang]}</li>
              ))}
            </ul>

            <section className="sheet-cta">
              <h3>{t.next}</h3>
              <p>{t.nextBody}</p>
              <a className="btn btn-accent btn-lg" href={waHref} rel="noopener" target="_blank">
                {t.waBtn}
              </a>
            </section>
          </article>

          {/* ذيل ثابت: Chrome يُعيد رسم العنصر الثابت على كلّ ورقة عند
              الطباعة، وهو السبيل الوحيد إلى ذيل متكرّر — صناديق هوامش
              ‎@page لا يدعمها. وهو محجوب عن الشاشة تماماً. */}
          <footer className="print-foot" aria-hidden="true">
            <p className="print-foot-warn">{t.alertShort}</p>
            <p className="print-foot-meta">
              <span>
                {t.footPhone}: <bdi className="latin">{BRAND.phoneIntl}</bdi>
              </span>
              <span>
                {t.footMail}: <bdi className="latin">{BRAND.email}</bdi>
              </span>
              <span>
                {t.footSite}: <bdi className="latin">liwa1.com</bdi>
              </span>
              <span>
                {t.footAddr}: {lang === "ar" ? BRAND.cityAr : BRAND.cityEn}
              </span>
              <span>
                {t.footCr}: <bdi className="latin">{BRAND.cr}</bdi>
              </span>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
