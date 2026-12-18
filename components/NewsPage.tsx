import { withLangs } from "@/i18n";
import { homePath, withBase, type Lang } from "@/lib/site";
import Shell from "./shell/Shell";

type Item = { id: string; date: string; title: string; lead: string; listTitle?: string; points?: string[]; body?: string; note?: string };

/** News about CTC MENA and ECM+, taken from the CTC MENA website. */
const COPY = withLangs({
  en: {
    crumb: "News",
    title: "News",
    lead: "Events, meetings and announcements from the CTC MENA team behind ECM+.",
    back: "Back to the home page",
    quoteLabel: "From the management",
    quote: "We are here to execute the company’s vision and grow CTC to sizeable quality company with unique attributes.",
    quoteBy: "Khaled Abdelaal",
    quoteRole: "Managing Director, CTC MENA",
    items: [
      {
        id: "itex-pavilion", date: "October 2026",
        title: "ECM+ at the Egyptian pavilion, ITEX Iraq 2026, Baghdad",
        lead: "The CTC MENA team took part in ITEX Iraq 2026 within the official Egyptian pavilion at the Baghdad International Fairgrounds, from 30 September to 3 October 2026.",
      },
      {
        id: "itex-announcement", date: "September 2026",
        title: "CTC announces its participation in ITEX Iraq 2026",
        lead: "CTC announced its participation in ITEX Iraq 2026, within the official Egyptian pavilion at the Baghdad International Fairgrounds, from 30 September to 3 October 2026, and invited decision-makers and technology professionals to visit its booth.",
        listTitle: "What visitors could explore",
        points: [
          "Digital transformation: modernizing institutional workflows.",
          "ERP: systems such as SAP and Odoo for finance, supply chain and operations.",
          "ECM+: secure electronic archiving, correspondence tracking and document lifecycle governance.",
          "AI-powered automation: data extraction and intelligent indexing.",
          "Systems integration: secure data flow across the enterprise.",
        ],
      },
      {
        id: "smart-documentation", date: "September 2026",
        title: "Strategic Forum for Smart Documentation",
        lead: "CTC took part in the Strategic Forum for Smart Documentation, held under the auspices of the IDSC of the Egyptian Cabinet, on spreading the culture of smart documentation and practical AI applications in document and archive management.",
        listTitle: "What CTC demonstrated",
        points: [
          "AI document intelligence: classifying, indexing and extracting data from physical and digital records.",
          "Correspondence and archiving with ECM+: fewer administrative bottlenecks and support for regulatory compliance.",
          "Governance platforms that connect legacy archives with cloud and AI.",
        ],
      },
    ] as Item[],
  },
  ar: {
    crumb: "الأخبار",
    title: "الأخبار",
    lead: "فعاليات ولقاءات وإعلانات من فريق CTC MENA المطوّر لمنظومة ECM+‎.",
    back: "العودة إلى الصفحة الرئيسية",
    quoteLabel: "من الإدارة",
    quote: "نحن هنا لتنفيذ رؤية الشركة وتنمية CTC لتصبح شركة كبيرة ذات جودة وسمات فريدة.",
    quoteBy: "خالد عبد العال",
    quoteRole: "العضو المنتدب، CTC MENA",
    items: [
      {
        id: "itex-pavilion", date: "أكتوبر 2026",
        title: "‎ECM+‎ في الجناح المصري بمعرض ITEX Iraq 2026 ببغداد",
        lead: "شارك فريق CTC MENA في معرض ITEX Iraq 2026 ضمن الجناح المصري الرسمي بأرض بغداد الدولية للمعارض، من 30 سبتمبر إلى 3 أكتوبر 2026.",
      },
      {
        id: "itex-announcement", date: "سبتمبر 2026",
        title: "CTC تعلن مشاركتها في معرض ITEX Iraq 2026",
        lead: "أعلنت CTC مشاركتها في معرض ITEX Iraq 2026 ضمن الجناح المصري الرسمي بأرض بغداد الدولية للمعارض، من 30 سبتمبر إلى 3 أكتوبر 2026، ودعت صنّاع القرار ومتخصصي التقنية لزيارة جناحها.",
        listTitle: "ما يمكن للزوار استكشافه",
        points: [
          "التحول الرقمي: تحديث سير العمل المؤسسي.",
          "تخطيط موارد المؤسسات: أنظمة مثل SAP وOdoo للمالية وسلاسل الإمداد والعمليات.",
          "‎ECM+‎: الأرشفة الإلكترونية الآمنة وتتبع المراسلات وحوكمة دورة حياة الوثائق.",
          "الأتمتة بالذكاء الاصطناعي: استخراج البيانات والفهرسة الذكية.",
          "تكامل الأنظمة: تدفق آمن للبيانات عبر المؤسسة.",
        ],
      },
      {
        id: "smart-documentation", date: "سبتمبر 2026",
        title: "المنتدى الاستراتيجي للتوثيق الذكي",
        lead: "شاركت CTC في المنتدى الاستراتيجي للتوثيق الذكي الذي عُقد برعاية مركز المعلومات ودعم اتخاذ القرار بمجلس الوزراء المصري، حول نشر ثقافة التوثيق الذكي والتطبيقات العملية للذكاء الاصطناعي في إدارة الوثائق والأرشيف.",
        listTitle: "ما استعرضته CTC",
        points: [
          "ذكاء الوثائق بالذكاء الاصطناعي: تصنيف السجلات الورقية والرقمية وفهرستها واستخراج بياناتها.",
          "المراسلات والأرشفة مع ‎ECM+‎: اختناقات إدارية أقل ودعم للامتثال التنظيمي.",
          "منصات حوكمة تربط الأرشيف القديم بالسحابة والذكاء الاصطناعي.",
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
        <section className="sp-hero" aria-labelledby="page-title">
          <div className="wrap">
            <h1 id="page-title">{c.title}</h1>
            <p className="sp-lead">{c.lead}</p>
          </div>
        </section>
        <section className="nw" aria-label={c.title}>
          <div className="wrap nw__wrap">
            <ol className="nw__list">
              {c.items.map((n) => (
                <li key={n.id}>
                  <article className="nw__item" id={n.id} aria-labelledby={`${n.id}-t`}>
                    <p className="nw__date">{n.date}</p>
                    <h2 id={`${n.id}-t`}>{n.title}</h2>
                    <p>{n.lead}</p>
                    {n.points ? (
                      <>
                        <h3>{n.listTitle}</h3>
                        <ul>{n.points.map((p) => <li key={p}>{p}</li>)}</ul>
                      </>
                    ) : null}
                    {n.note ? <p>{n.note}</p> : null}
                  </article>
                </li>
              ))}
            </ol>
            <figure className="nw__quote">
              <p className="nw__qlabel">{c.quoteLabel}</p>
              <blockquote><p>{c.quote}</p></blockquote>
              <figcaption><strong>{c.quoteBy}</strong><span>{c.quoteRole}</span></figcaption>
            </figure>
            <p className="nw__back"><a href={home}>{c.back}</a></p>
          </div>
        </section>
      </main>
    </Shell>
  );
}
