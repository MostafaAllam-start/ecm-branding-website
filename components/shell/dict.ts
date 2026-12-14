import { localize, type Extra } from "@/i18n";
import type { Lang } from "@/lib/site";

/**
 * Header, footer and announcement copy, taken from the Portico home pages.
 * Link targets use the home page's own spelling: "documents/" (a page), "#contact"
 * (an anchor on the home page) or "/support" (another app on the site).
 * Latin names sit inside <bdi> (rendered by rich()).
 */
export interface FooterColumn {
  title: string;
  links: { href: string; label: string; prefill?: string; rel?: string }[];
}

export interface ShellDict {
  lang: Lang;
  dir: "ltr" | "rtl";
  skip: string;
  notice: { badge: string; text: string; link: string; aria: string; close: string };
  header: {
    homeAria: string;
    darkMode: string;
    menu: string;
    navAria: string;
    suite: string;
    modulesHeading: string;
    exploreSuite: string;
    solutions: string;
    capture: { title: string; desc: string };
    chat: { title: string; desc: string };
    about: string;
    support: { label: string; href: string };
    products: string;
    productsSolutions: string;
    partners: string;
    partnersAll: string;
    news: string;
    supportPortal: string;
    partnerPortal: { label: string; href: string };
    customerPortal: { label: string; href: string };
    cta: string;
  };
  /** The "page not found" screen. */
  notFound: { title: string; text: string; home: string };
  footer: {
    tagline: string;
    ctc: { alt: string; text: string };
    navAria: string;
    columns: FooterColumn[];
    copyright: string;
    legal: { href: string; label: string }[];
  };
}

/** Where the partner portal lives; deployments can point this at their own address. */
const PARTNER_PORTAL = process.env.NEXT_PUBLIC_PARTNER_PORTAL_URL || "";
/** Same for the customer portal. When either is unset, the link opens this site's own sign-in screen. */
const CUSTOMER_PORTAL = process.env.NEXT_PUBLIC_CUSTOMER_PORTAL_URL || "";

const SOURCE: Record<"en" | "ar", ShellDict> = {
  en: {
    lang: "en",
    dir: "ltr",
    skip: "Skip to main content",
    notice: {
      badge: "New",
      text: "ECM+ enters the Iraqi market from ITEX Iraq 2026 in Baghdad",
      link: "Details",
      aria: "Announcement",
      close: "Dismiss announcement",
    },
    header: {
      homeAria: "ECM+ Business Suite, home page",
      darkMode: "Dark mode",
      menu: "Menu",
      navAria: "Main navigation",
      suite: "Suite",
      modulesHeading: "The suite",
      exploreSuite: "Explore the suite",
      solutions: "Solutions",
      capture: {
        title: "Document Capture",
        desc: "Scan, upload or file from email; OCR and AI-filled index fields.",
      },
      chat: {
        title: "Chat with Your Documents",
        desc: "Ask questions across your documents and get answers with sources.",
      },
      about: "About us",
      support: { label: "Support", href: "/support" },
      products: "Products",
      productsSolutions: "Solutions",
      partners: "Partners",
      partnersAll: "All partners",
      news: "News",
      supportPortal: "Support Portal",
      partnerPortal: { label: "Partner Portal", href: PARTNER_PORTAL || "/support/partner-login" },
      customerPortal: { label: "Customer Portal", href: CUSTOMER_PORTAL || "/support/login" },
      cta: "Request a demo",
    },
    notFound: {
      title: "Page not found",
      text: "The page you asked for isn't on this site. It may have moved, or the link may be out of date.",
      home: "Go to the home page",
    },
    footer: {
      tagline: "A unified suite for the management of documents, correspondence, processes and meetings.",
      ctc: { alt: "CTC MENA, exclusive agent", text: "ECM Plus is a Canadian company. CTC MENA is its exclusive agent." },
      navAria: "Footer",
      columns: [
        {
          title: "Suite",
          links: [
            { href: "documents/", label: "Document Management" },
            { href: "correspondence/", label: "Administrative Communications" },
            { href: "processes/", label: "Business Process Automation" },
            { href: "meetings/", label: "Board and Committee Management" },
            { href: "support-portal/", label: "Support Portal" },
          ],
        },
        { title: "Solutions", links: [{ href: "capture/", label: "Document Capture" }, { href: "chat/", label: "Chat with Your Documents" }] },
        {
          title: "Sectors",
          links: [
            { href: "#sector-government", label: "Government" },
            { href: "#sector-finance", label: "Banking and finance" },
            { href: "#sector-healthcare", label: "Healthcare" },
            { href: "#sector-education", label: "Education" },
            { href: "#sector-energy", label: "Energy and construction" },
          ],
        },
        {
          title: "Resources",
          links: [
            { href: "#contact", label: "Product overview", prefill: "Please send us the ECM+ product overview." },
            { href: "#why", label: "Why ECM+" },
            { href: "#security", label: "Security" },
            { href: "#ai", label: "AI in ECM+" },
            { href: "#contact", label: "Integration guide", prefill: "Please send us the ECM+ integration guide." },
            { href: "#start", label: "Getting started" },
            { href: "#faq", label: "Frequently asked questions" },
            { href: "#contact", label: "Request a demo" },
          ],
        },
        {
          title: "Client portal",
          links: [
            { href: "/support", label: "Support centre" },
            { href: "/support/login", label: "Sign in to the client portal" },
          ],
        },
        {
          title: "Company",
          links: [
            { href: "about/", label: "About ECM Plus" },
            { href: "#news", label: "News" },
            { href: "https://ctcmena.com", label: "CTC MENA, exclusive agent", rel: "noopener" },
            { href: "#contact", label: "Contact" },
          ],
        },
      ],
      copyright: "© 2026 ECM Plus. All rights reserved.",
      // Privacy and Terms come back here once those pages exist. The support app's ticket and
      // suggestion screens are not part of this site, so the footer no longer links to them.
      legal: [],
    },
  },
  ar: {
    lang: "ar",
    dir: "rtl",
    skip: "الانتقال إلى المحتوى الرئيسي",
    notice: {
      badge: "جديد",
      text: "<bdi>ECM+</bdi> تنطلق إلى السوق العراقي من معرض <bdi>ITEX Iraq 2026</bdi> في بغداد",
      link: "التفاصيل",
      aria: "إعلان",
      close: "إغلاق الإعلان",
    },
    header: {
      homeAria: "ECM+ Business Suite — الصفحة الرئيسية",
      darkMode: "الوضع الداكن",
      menu: "القائمة",
      navAria: "التنقل الرئيسي",
      suite: "المنظومة",
      modulesHeading: "المنظومة",
      exploreSuite: "استكشف المنظومة",
      solutions: "الحلول",
      capture: {
        title: "التقاط الوثائق",
        desc: "مسح ورفع وحفظ من البريد؛ تعرّف على النص وحقول فهرسة يعبّئها الذكاء الاصطناعي.",
      },
      chat: {
        title: "الدردشة مع وثائقكم",
        desc: "اطرحوا أسئلتكم على وثائقكم واحصلوا على إجابات بمصادرها.",
      },
      about: "من نحن",
      support: { label: "الدعم", href: "/support?lang=ar" },
      products: "المنتجات",
      productsSolutions: "الحلول",
      partners: "الشركاء",
      partnersAll: "جميع الشركاء",
      news: "الأخبار",
      supportPortal: "بوابة الدعم",
      partnerPortal: { label: "بوابة الشركاء", href: PARTNER_PORTAL ? `${PARTNER_PORTAL}${PARTNER_PORTAL.includes("?") ? "&" : "?"}lang=ar` : "/ar/support/partner-login" },
      customerPortal: { label: "بوابة العملاء", href: CUSTOMER_PORTAL ? `${CUSTOMER_PORTAL}${CUSTOMER_PORTAL.includes("?") ? "&" : "?"}lang=ar` : "/ar/support/login" },
      cta: "اطلب عرضًا تجريبيًا",
    },
    notFound: {
      title: "الصفحة غير موجودة",
      text: "الصفحة التي طلبتها غير موجودة على هذا الموقع. ربما نُقلت، أو أن الرابط قديم.",
      home: "الانتقال إلى الصفحة الرئيسية",
    },
    footer: {
      tagline: "منظومة موحّدة لإدارة الوثائق والمراسلات والإجراءات والاجتماعات.",
      ctc: { alt: "CTC MENA، الوكيل الحصري", text: "الوكيل الحصري والمسؤولة عن تعريب المنتج." },
      navAria: "روابط التذييل",
      columns: [
        {
          title: "المنظومة",
          links: [
            { href: "documents/", label: "إدارة الوثائق" },
            { href: "correspondence/", label: "الاتصالات الإدارية" },
            { href: "processes/", label: "أتمتة الإجراءات" },
            { href: "meetings/", label: "إدارة المجالس واللجان" },
            { href: "support-portal/", label: "بوابة الدعم" },
          ],
        },
        { title: "الحلول", links: [{ href: "capture/", label: "التقاط الوثائق" }, { href: "chat/", label: "الدردشة مع وثائقكم" }] },
        {
          title: "القطاعات",
          links: [
            { href: "#sector-government", label: "الجهات الحكومية" },
            { href: "#sector-finance", label: "البنوك والقطاع المالي" },
            { href: "#sector-healthcare", label: "الرعاية الصحية" },
            { href: "#sector-education", label: "التعليم" },
            { href: "#sector-energy", label: "الطاقة والإنشاءات" },
          ],
        },
        {
          title: "الموارد",
          links: [
            { href: "#contact", label: "نظرة عامة على المنتج", prefill: "نرجو إرسال النظرة العامة على منظومة ECM+‎." },
            { href: "#why", label: "لماذا <bdi>ECM+</bdi>" },
            { href: "#security", label: "الأمان والحوكمة" },
            { href: "#ai", label: "الذكاء الاصطناعي" },
            { href: "#contact", label: "دليل التكامل", prefill: "نرجو إرسال دليل التكامل لمنظومة ECM+‎." },
            { href: "#start", label: "خطوات البدء" },
            { href: "#faq", label: "الأسئلة الشائعة" },
            { href: "#contact", label: "اطلب عرضًا تجريبيًا" },
          ],
        },
        {
          title: "بوابة العملاء",
          links: [
            { href: "/support?lang=ar", label: "مركز الدعم" },
            { href: "/support/login?lang=ar", label: "الدخول إلى بوابة العملاء" },
          ],
        },
        {
          title: "الشركة",
          links: [
            { href: "about/", label: "عن <bdi>ECM Plus</bdi>" },
            { href: "#news", label: "الأخبار" },
            { href: "https://ctcmena.com", label: "<bdi>CTC MENA</bdi>، الوكيل الحصري", rel: "noopener" },
            { href: "#contact", label: "تواصل معنا" },
          ],
        },
      ],
      copyright: "© 2026 <bdi>ECM Plus</bdi>. جميع الحقوق محفوظة.",
      legal: [],
    },
  },
};

/** An external portal address, asking it for `lang`. */
const inLang = (url: string, lang: Lang) => `${url}${url.includes("?") ? "&" : "?"}lang=${lang}`;

/** French and German: the English shell translated, with links pointing at that language's pages. */
function translated(lang: Extra): ShellDict {
  const d = localize(SOURCE.en, lang);
  // Pages this site has in every language; the rest of /support belongs to the support app.
  const OWN = new Set(["/support", "/support/login"]);
  const link = (href: string) => (OWN.has(href) ? `/${lang}${href}` : href.startsWith("/") ? inLang(href, lang) : href);
  return {
    ...d,
    lang,
    header: {
      ...d.header,
      support: { ...d.header.support, href: `/${lang}/support` },
      partnerPortal: { ...d.header.partnerPortal, href: PARTNER_PORTAL ? inLang(PARTNER_PORTAL, lang) : `/${lang}/support/partner-login` },
      customerPortal: { ...d.header.customerPortal, href: CUSTOMER_PORTAL ? inLang(CUSTOMER_PORTAL, lang) : `/${lang}/support/login` },
    },
    footer: {
      ...d.footer,
      columns: d.footer.columns.map((c) => ({ ...c, links: c.links.map((l) => ({ ...l, href: link(l.href) })) })),
      legal: d.footer.legal.map((l) => ({ ...l, href: link(l.href) })),
    },
  };
}

export const SHELL: Record<Lang, ShellDict> = { ...SOURCE, fr: translated("fr"), de: translated("de") };
