import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PrintButton } from "@/components/print-button";
import { FitPages } from "../../../models/[slug]/datasheet/fit-pages";
import { GENERATOR_SIZES, sizeData, typicalUse } from "@/content/generator-sizes";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { company, SITE_URL } from "@/lib/site";
import type { Locale } from "@/lib/utils";
import s from "./chart.module.css";

export const revalidate = 86400;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  // gated download: the indexable version is /generators/sizes
  return buildMetadata({
    locale,
    path: "/generators/sizes/chart",
    title: locale === "ar" ? "جدول أحجام مولدات الديزل (PDF)" : "Diesel generator size chart (PDF)",
    description: locale === "ar" ? "جدول أحجام مولدات الديزل القياسية من 10 إلى 2500 ك.ف.أ." : "Standard diesel generator sizes from 10 to 2500 kVA.",
    noindex: true,
  });
}

const fmt = (v: number, d = 0) => new Intl.NumberFormat("en-AE", { maximumFractionDigits: d, minimumFractionDigits: d }).format(v);
const lh = (v: number) => fmt(v, v < 10 ? 1 : 0);

/** One-page A4 size chart (same figures as /generators/sizes), downloaded behind the lead gate as a PDF. */
export default async function SizeChartPrint({ params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const ar = locale === "ar";
  const heads = ar
    ? ["الحجم (احتياطي)", "الكيلوواط", "الاستخدام المعتاد", "التيار 400 فولت", "ATS", "ديزل 50%", "ديزل 75%", "ديزل 100%"]
    : ["Size (standby)", "kW", "Typical use", "Amps @ 400 V", "ATS", "Diesel 50%", "Diesel 75%", "Diesel 100%"];
  const host = SITE_URL.replace(/^https?:\/\//, "");

  return (
    <div className={s.doc} dir={ar ? "rtl" : "ltr"}>
      <FitPages />
      <div className={s.toolbar}>
        <PrintButton label={ar ? "حفظ PDF / طباعة" : "Save PDF / Print"} />
      </div>
      <section className={`sheet ${s.page}`}>
        <div className={s.band}>
          <div>
            <h1>{ar ? "جدول أحجام مولدات الديزل" : "Diesel Generator Size Chart"}</h1>
            <p>{ar ? "المقاسات القياسية من 10 إلى 2500 ك.ف.أ: الكيلوواط والتيار ولوحة ATS واستهلاك الديزل" : "Standard sizes 10–2500 kVA: kW, current, ATS panel and diesel use"}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-full-red.png" alt="4U Power Generation" className={s.logo} />
        </div>
        <div className={s.body}>
          <table className={s.table}>
            <thead>
              <tr>{heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {GENERATOR_SIZES.map((k) => {
                const d = sizeData(k);
                return (
                  <tr key={k}>
                    <th scope="row" className={s.num}>{ar ? `${fmt(k)} ك.ف.أ` : `${fmt(k)} kVA`}</th>
                    <td className={s.num}>{fmt(d.kw)}</td>
                    <td className={s.use}>{ar ? typicalUse(k).ar : typicalUse(k).en}</td>
                    <td className={s.num}><span className={s.ltr}>{fmt(Math.round(d.amps))} A</span></td>
                    <td className={s.num}><span className={s.ltr}>{fmt(d.ats)} A</span></td>
                    <td className={s.num}><span className={s.ltr}>{lh(d.fuel50)} L/h</span></td>
                    <td className={s.num}><span className={s.ltr}>{lh(d.fuel75)} L/h</span></td>
                    <td className={s.num}><span className={s.ltr}>{lh(d.fuel100)} L/h</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className={s.notes}>
            <p>
              {ar
                ? "قدرات احتياطية (Standby)، قيم تقريبية عند معامل قدرة 0.8 وجهد 400 فولت ثلاثي الأطوار. القدرة الأساسية (Prime) أقل بنحو 10%. استهلاك الديزل تقديري؛ الأرقام الدقيقة في داتاشيت كل موديل، وتُؤكَّد في عرض السعر."
                : "Standby ratings; approximate values at 0.8 pf and 400 V three-phase. The prime rating is about 10% lower. Diesel use is indicative; exact figures are on each model's datasheet and are confirmed in your quotation."}
            </p>
            <p>
              {ar
                ? "تحويل سريع: الكيلوواط = ك.ف.أ × 0.8. ولحمل بالكيلوواط: ك.ف.أ المطلوبة = الكيلوواط ÷ 0.8، ثم اختر المقاس الأكبر التالي."
                : "Quick conversion: kW = kVA × 0.8. For a load in kW: kVA needed = kW ÷ 0.8, then choose the next size up."}
            </p>
          </div>
          <div className={s.cta}>
            <div>
              <b>{ar ? "محتاج عرض سعر لمقاس معين؟" : "Need a quotation for one of these sizes?"}</b>
              <br />
              <span>{ar ? "أرسل قائمة الأحمال على الواتساب ونرسل لك عرض السعر خلال 24 ساعة." : "Send your load list on WhatsApp and we send a quotation within 24 hours."}</span>
            </div>
            <div>
              <b className={s.ltr}>{company.phone}</b>
              <br />
              <span className={s.ltr}>{host}</span>
            </div>
          </div>
        </div>
        <footer className={s.foot}>
          <span>{ar ? `${company.legalNameAr} · رخصة سيف زون رقم ${company.licenseNo}` : `${company.legalName} · SAIF Zone licence No. ${company.licenseNo}`}</span>
          <span className={s.ltr}>{company.email} · {host}</span>
        </footer>
      </section>
    </div>
  );
}
