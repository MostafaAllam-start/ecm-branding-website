import { withLangs } from "@/i18n";
import { homePath, withBase, type Lang } from "@/lib/site";
import Shell from "./shell/Shell";

type Item = { id: string; photo?: string; photoAlt?: string; date: string; title: string; lead: string; listTitle?: string; points?: string[]; body?: string; note?: string };

/** News about CTC MENA and ECM+, taken from the CTC MENA website. */
const COPY = withLangs({
  en: {
    crumb: "News",
    title: "News",
    back: "Back to the home page",
    items: [
      {
        id: "itex-pavilion", date: "October 2026", photo: "/assets/photos/portico/p11-itex-800.webp", photoAlt: "The CTC MENA team at ITEX Iraq 2026",
        title: "ECM+ at the Egyptian pavilion, ITEX Iraq 2026, Baghdad",
        lead: "The CTC MENA team took part in ITEX Iraq 2026 within the official Egyptian pavilion at the Baghdad International Fairgrounds, from 30 September to 3 October 2026.",
        listTitle: "What visitors could explore",
        points: [
          "Digital transformation: modernizing institutional workflows.",
          "ERP: systems such as SAP and Odoo for finance, supply chain and operations.",
          "ECM+: secure electronic archiving, correspondence tracking and document lifecycle governance.",
          "AI-powered automation: data extraction and intelligent indexing.",
          "Systems integration: secure data flow across the enterprise.",
        ],
      },
    ] as Item[],
  },
  ar: {
    crumb: "الأخبار",
    title: "الأخبار",
    back: "العودة إلى الصفحة الرئيسية",
    items: [
      {
        id: "itex-pavilion", date: "أكتوبر 2026", photo: "/assets/photos/portico/p11-itex-800.webp", photoAlt: "فريق CTC MENA في معرض ITEX Iraq 2026",
        title: "⁦ECM+⁩ في الجناح المصري بمعرض ITEX Iraq 2026 ببغداد",
        lead: "شارك فريق CTC MENA في معرض ITEX Iraq 2026 ضمن الجناح المصري الرسمي بأرض بغداد الدولية للمعارض، من 30 سبتمبر إلى 3 أكتوبر 2026.",
        listTitle: "ما يمكن للزوار استكشافه",
        points: [
          "التحول الرقمي: تحديث سير العمل المؤسسي.",
          "تخطيط موارد المؤسسات: أنظمة مثل SAP وOdoo للمالية وسلاسل الإمداد والعمليات.",
          "⁦ECM+⁩: الأرشفة الإلكترونية الآمنة وتتبع المراسلات وحوكمة دورة حياة الوثائق.",
          "الأتمتة بالذكاء الاصطناعي: استخراج البيانات والفهرسة الذكية.",
          "تكامل الأنظمة: تدفق آمن للبيانات عبر المؤسسة.",
        ],
      },
    ] as Item[],
  },
});

export default function NewsPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const home = withBase(homePath(lang));
  return (
    <Shell lang={lang} current="news">
      <main id="main" className="sp">
        <section className="sp-hero sp-hero--slim" aria-labelledby="page-title">
          <div className="wrap">
            <h1 id="page-title">{c.title}</h1>
          </div>
        </section>
        <section className="nw" aria-label={c.title}>
          <div className="wrap nw__wrap">
            <ol className="nw__list">
              {c.items.map((n) => (
                <li key={n.id}>
                  <article className={`nw__item${n.photo ? " nw__item--photo" : ""}`} id={n.id} aria-labelledby={`${n.id}-t`}>
                    {n.photo ? <img className="nw__photo" src={withBase(n.photo)} width="800" height="600" alt={n.photoAlt} loading="lazy" decoding="async" /> : null}
                    <div className="nw__body">
                      <p className="nw__date">{n.date}</p>
                      <h2 id={`${n.id}-t`}>{n.title}</h2>
                      <p className="nw__lead">{n.lead}</p>
                      {n.points ? (
                        <>
                          <h3>{n.listTitle}</h3>
                          <ul>{n.points.map((p) => <li key={p}>{p}</li>)}</ul>
                        </>
                      ) : null}
                      {n.note ? <p>{n.note}</p> : null}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
            <p className="nw__back"><a href={home}>{c.back}</a></p>
          </div>
        </section>
      </main>
    </Shell>
  );
}
