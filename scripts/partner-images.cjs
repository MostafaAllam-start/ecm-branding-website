// Builds the Arabic, French and German Partner Portal pictures from the English one:
// each English text area is filled from the pixels beside it, then the translation is drawn in its place.
// The logo and the screen on the laptop stay as they are.  Run: node scripts/partner-images.cjs
const sharp = require("sharp");

const DIR = "public/assets/photos";
const SOURCE = `${DIR}/partner-portal.webp`;
const DARK = "#15171c";
const FEATHER = 3;

// [x0, y0, x1, y1] of each English text area in the 1672x941 source.
const PILL = [334, 288, 612, 334];
const TITLE = [176, 354, 676, 421];
const SUBTITLE = [128, 428, 722, 460];
// Ten cards: horizontal extent of each column, then the text band of each row.
const COLS = [[101, 385], [412, 685], [713, 980], [1006, 1279], [1307, 1582]];
const ROWS = [[584, 656], [733, 805]];
// The five labels along the bottom bar.
const BAR = [[163, 352], [468, 684], [801, 976], [1087, 1268], [1362, 1600]];
const BAR_Y = [862, 904];

const COPY = {
  ar: {
    pill: "بالذكاء الاصطناعي",
    title: "بوابة الشركاء",
    subtitle: "منصة موحّدة وذكية لشركاء ⁦ECM+⁩",
    cards: [
      ["لوحة المعلومات الذكية", "المؤشرات والتنبيهات"],
      ["إدارة\nتذاكر الدعم", "إنشاء الحالات ومتابعتها"],
      ["مساعد الدعم\nبالذكاء الاصطناعي", "مساعدة ذكية وحل المشكلات"],
      ["مركز المعرفة\nوالتوثيق", "الأدلة والأسئلة الشائعة"],
      ["إدارة التراخيص\nوالاشتراكات", "التفعيل والتجديد والمتابعة"],
      ["إدارة العملاء\nوالمشاريع", "العملاء والنشر ومراحل العمل"],
      ["تنزيل البرمجيات\nوإدارة الإصدارات", "الحزم والتحديثات والملاحظات"],
      ["مركز المطورين\nوالتكامل", "الواجهات والتوثيق والاختبار"],
      ["أكاديمية الشركاء\nوالشهادات", "التدريب والدورات والشهادات"],
      ["التواصل والتعاون\nمع الشركاء", "المحادثة والاجتماعات والملاحظات"],
    ],
    bar: ["حل أسرع", "تعاون أفضل", "متاح 24/7", "كفاءة أعلى", "قيمة أكبر للشركاء"],
  },
  fr: {
    pill: "Propulsé par l’IA",
    title: "Portail partenaires",
    subtitle: "Une plateforme unifiée et intelligente pour les partenaires ECM+",
    cards: [
      ["Tableau de bord\nintelligent", "Indicateurs et alertes"],
      ["Gestion des\ntickets", "Créer, suivre et escalader"],
      ["Assistant\nd’assistance IA", "Aide et dépannage"],
      ["Centre de\nconnaissances", "Guides, FAQ et manuels"],
      ["Licences et\nabonnements", "Activer, renouveler, suivre"],
      ["Clients et\nprojets", "Clients, déploiements, jalons"],
      ["Téléchargements\net versions", "Packages, correctifs, notes"],
      ["Développeurs et\nintégration", "API, documentation, sandbox"],
      ["Académie et\ncertification", "Formations et certifications"],
      ["Communication et\ncollaboration", "Chat, réunions et retours"],
    ],
    bar: ["Résolution rapide", "Meilleure collaboration", "Disponible 24/7", "Plus d’efficacité", "Plus de valeur partenaire"],
  },
  de: {
    pill: "KI-gestützt",
    title: "Partnerportal",
    subtitle: "Eine zentrale, intelligente Plattform für ECM+ Partner",
    cards: [
      ["Intelligentes\nDashboard", "KPIs, Hinweise, Überblick"],
      ["Verwaltung von\nSupport-Tickets", "Erstellen und eskalieren"],
      ["KI-gestützter\nSupport-Assistent", "Hilfe und Fehlerbehebung"],
      ["Wissens- und\nDoku-Zentrum", "Leitfäden, FAQs, Handbücher"],
      ["Lizenzen und\nAbonnements", "Aktivieren und verlängern"],
      ["Kunden und\nProjekte", "Kunden und Meilensteine"],
      ["Downloads und\nReleases", "Pakete, Patches, Hinweise"],
      ["Entwickler und\nIntegration", "APIs, Doku und Sandbox"],
      ["Partnerakademie\nund Zertifikate", "Schulungen und Kurse"],
      ["Kommunikation und\nZusammenarbeit", "Chat, Meetings, Feedback"],
    ],
    bar: ["Schnellere Lösungen", "Bessere Zusammenarbeit", "Rund um die Uhr", "Höhere Effizienz", "Mehr Partnernutzen"],
  },
};

/** Fill a rectangle row by row, blending from the pixels just left of it to those just right of it. */
function erase(pixels, width, channels, [x0, y0, x1, y1]) {
  const sample = (x, y, c) => {
    let sum = 0;
    for (let d = 0; d < 3; d++) sum += pixels[(y * width + x + d) * channels + c];
    return sum / 3;
  };
  for (let y = y0; y < y1; y++) {
    for (let c = 0; c < channels; c++) {
      const a = sample(x0 - 3, y, c);
      const b = sample(x1, y, c);
      // The top and bottom few rows fade into the original, so the patch has no hard edge.
      const strength = Math.min(1, (y - y0 + 1) / FEATHER, (y1 - y) / FEATHER);
      for (let x = x0; x < x1; x++) {
        const i = (y * width + x) * channels + c;
        const fill = a + ((b - a) * (x - x0)) / (x1 - x0);
        pixels[i] = Math.round(pixels[i] + (fill - pixels[i]) * strength);
      }
    }
  }
}

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** A line of text as a layer centred in a box, shrunk if it would not fit. */
async function line(text, size, color, weight, [x0, y0, x1, y1]) {
  const maxW = x1 - x0;
  const maxH = y1 - y0;
  const draw = (px) =>
    sharp({ text: { text: `<span foreground="${color}">${escape(text)}</span>`, font: `Segoe UI ${weight} ${px}`, dpi: 72, rgba: true } }).png().toBuffer({ resolveWithObject: true });
  let px = size;
  let out = await draw(px);
  while ((out.info.width > maxW || out.info.height > maxH) && px > 8) out = await draw(--px);
  return {
    input: out.data,
    left: Math.round(x0 + (maxW - out.info.width) / 2),
    top: Math.round(y0 + (maxH - out.info.height) / 2),
  };
}

async function build(lang) {
  const t = COPY[lang];
  const { data, info } = await sharp(SOURCE).raw().toBuffer({ resolveWithObject: true });
  const boxes = [PILL, TITLE, SUBTITLE];
  for (const [y0, y1] of ROWS) for (const [x0, x1] of COLS) boxes.push([x0, y0, x1, y1]);
  for (const [x0, x1] of BAR) boxes.push([x0, BAR_Y[0], x1, BAR_Y[1]]);
  for (const box of boxes) erase(data, info.width, info.channels, box);

  const layers = [
    line(t.pill, 34, "#ffffff", "Bold", PILL),
    line(t.title, 62, DARK, "Heavy", TITLE),
    line(t.subtitle, 25, "#33363d", "Semi-Bold", SUBTITLE),
  ];
  t.cards.forEach(([title, text], i) => {
    const [x0, x1] = COLS[i % 5];
    const [y0, y1] = ROWS[Math.floor(i / 5)];
    const parts = title.split("\n");
    const lineH = 23;
    // One or two title lines, then the description, centred together in the card's text band.
    const top = y0 + (y1 - y0 - (parts.length * lineH + 24)) / 2;
    parts.forEach((p, n) => layers.push(line(p, 21, DARK, "Bold", [x0, Math.round(top + n * lineH), x1, Math.round(top + (n + 1) * lineH + 4)])));
    const textTop = Math.round(top + parts.length * lineH + 3);
    layers.push(line(text, 17, "#2c2f36", "", [x0, textTop, x1, textTop + 24]));
  });
  t.bar.forEach((label, i) => layers.push(line(label, 22, "#ffffff", "Semi-Bold", [BAR[i][0], BAR_Y[0], BAR[i][1], BAR_Y[1]])));

  const file = `${DIR}/partner-portal-${lang}.webp`;
  await sharp(data, { raw: info }).composite(await Promise.all(layers)).webp({ quality: 90 }).toFile(file);
  console.log("wrote", file);
}

(async () => {
  for (const lang of Object.keys(COPY)) await build(lang);
})();
