import { bi } from "@/i18n";
import { LANGS, SITE, absUrl, type Lang } from "@/lib/site";

const LOGO = `${SITE}/assets/brand/ecmplus-ai-logo.png`;

/** Organization, CTC MENA and SoftwareApplication graph of the home page (from the home <head>). */
export function homeJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "ECM Plus",
        url: `${SITE}/`,
        logo: LOGO,
        address: { "@type": "PostalAddress", addressCountry: "CA" },
      },
      {
        "@type": "Organization",
        "@id": "https://ctcmena.com/#organization",
        name: "CTC MENA",
        url: "https://ctcmena.com",
        description: bi("Exclusive agent for ECM Plus, responsible for its Arabization.", "الوكيل الحصري لشركة ECM Plus والمسؤول عن تعريب المنتج.")[lang],
      },
      {
        "@type": "SoftwareApplication",
        name: "ECM+ Business Suite",
        alternateName: "ECM Plus",
        url: absUrl(lang),
        image: LOGO,
        description: bi("Document management, official correspondence, process automation and meeting management in one multi-language suite, hosted on the organization's own servers.", "إدارة الوثائق والمراسلات الرسمية وأتمتة الإجراءات وإدارة الاجتماعات في منظومة واحدة متعددة اللغات تعمل على خوادم المؤسسة.")[lang],
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        inLanguage: [lang, ...LANGS.filter((l) => l !== lang)],
        publisher: { "@id": `${SITE}/#organization` },
      },
    ],
  };
}
