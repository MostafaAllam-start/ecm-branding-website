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
        id: "security-conference", date: "October 2026",
        title: "Mechanization and Information Security Conference, National Service Projects Organization",
        lead: "CTC took part in the Mechanization and Information Security Conference organized by the National Service Projects Organization (NSPO), a platform for mechanization, information security and the protection of critical technology infrastructure.",
        listTitle: "What CTC presented",
        points: [
          "Mechanization and ERP, to automate workflow cycles and connect departments in one digital environment.",
          "Information security and critical infrastructure protection, with leading global technology providers.",
          "Smart document and record management: electronic archiving and AI applications for data confidentiality and fast retrieval.",
        ],
        note: "The team met military and civilian leaders and experts to exchange ideas on secure digital transformation.",
      },
      {
        id: "meteorological-authority", date: "October 2026",
        title: "A meeting with the Egyptian Meteorological Authority",
        lead: "CTC accepted an invitation from the Egyptian Meteorological Authority (EMA) to meet its leadership and senior officials and to explore cooperation on digital solutions for the Authority’s operations.",
        listTitle: "What CTC showed",
        points: [
          "Streamlining and automating complex operational procedures.",
          "Modernizing content management and internal workflows.",
          "Getting more value from institutional data.",
          "Real-time indicators and analytics for executive decisions.",
        ],
        note: "Khaled Abdelaal stressed that advanced digital systems improve efficiency, speed up workflows and raise service quality, and that data-driven insight lets leaders decide faster and more accurately.",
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
        id: "idsc-conference", date: "September 2026",
        title: "The Information and Decision Support Center conference",
        lead: "CTC took part in the conference organized by the Information and Decision Support Center (IDSC) of the Egyptian Cabinet, which showcased technology and smart solutions for government and institutional workflows.",
        listTitle: "Themes CTC highlighted",
        points: [
          "Operational efficiency: automating workflow cycles and reducing paper-based transactions.",
          "AI in archive management: automated data extraction, intelligent indexing and secure handling of sensitive records.",
          "Institutional integration: connecting systems for real-time decisions.",
        ],
        note: "The team spoke with decision-makers, experts and officials about improving technology infrastructure.",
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
        id: "security-conference", date: "أكتوبر 2026",
        title: "مؤتمر الميكنة وأمن المعلومات، جهاز مشروعات الخدمة الوطنية",
        lead: "شاركت CTC في مؤتمر الميكنة وأمن المعلومات الذي نظّمه جهاز مشروعات الخدمة الوطنية، وهو منصة للميكنة وأمن المعلومات وحماية البنية التحتية التقنية الحيوية.",
        listTitle: "ما عرضته CTC",
        points: [
          "الميكنة وتخطيط موارد المؤسسات لأتمتة دورات العمل وربط الإدارات في بيئة رقمية واحدة.",
          "أمن المعلومات وحماية البنية التحتية الحيوية بالتعاون مع مزوّدي التقنية العالميين.",
          "إدارة الوثائق والسجلات الذكية: الأرشفة الإلكترونية وتطبيقات الذكاء الاصطناعي لحماية سرية البيانات وسرعة الاسترجاع.",
        ],
        note: "التقى الفريق قيادات وخبراء عسكريين ومدنيين لتبادل الأفكار حول التحول الرقمي الآمن.",
      },
      {
        id: "meteorological-authority", date: "أكتوبر 2026",
        title: "لقاء مع الهيئة المصرية العامة للأرصاد الجوية",
        lead: "لبّت CTC دعوة الهيئة المصرية العامة للأرصاد الجوية للقاء قيادتها وكبار مسؤوليها، واستكشاف التعاون في الحلول الرقمية لعمليات الهيئة.",
        listTitle: "ما عرضته CTC",
        points: [
          "تبسيط الإجراءات التشغيلية المعقدة وأتمتتها.",
          "تحديث إدارة المحتوى وسير العمل الداخلي.",
          "تعظيم الاستفادة من بيانات المؤسسة.",
          "مؤشرات وتحليلات لحظية لدعم قرارات الإدارة التنفيذية.",
        ],
        note: "أكد خالد عبد العال أن النظم الرقمية المتقدمة ترفع الكفاءة وتسرّع سير العمل وتحسّن جودة الخدمة، وأن الرؤى المبنية على البيانات تمكّن القادة من اتخاذ قرارات أسرع وأدق.",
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
        id: "idsc-conference", date: "سبتمبر 2026",
        title: "مؤتمر مركز المعلومات ودعم اتخاذ القرار",
        lead: "شاركت CTC في المؤتمر الذي نظّمه مركز المعلومات ودعم اتخاذ القرار بمجلس الوزراء المصري، وعُرضت فيه حلول تقنية ذكية لسير العمل الحكومي والمؤسسي.",
        listTitle: "المحاور التي أبرزتها CTC",
        points: [
          "الكفاءة التشغيلية: أتمتة دورات العمل وتقليل المعاملات الورقية.",
          "الذكاء الاصطناعي في إدارة الأرشيف: استخراج البيانات آليًا والفهرسة الذكية والتعامل الآمن مع السجلات الحساسة.",
          "التكامل المؤسسي: ربط الأنظمة لاتخاذ قرارات لحظية.",
        ],
        note: "تحدّث الفريق مع صنّاع القرار والخبراء والمسؤولين حول تطوير البنية التقنية.",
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
