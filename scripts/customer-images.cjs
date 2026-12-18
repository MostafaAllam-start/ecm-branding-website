// Builds the Customer Portal pictures from the Partner Portal ones (same photo and layout):
// the partner-only wording is replaced by customer wording, the "Developer & Integration" card (which the
// customer portal does not have) is removed and the other four bottom cards are centred.
// Run after scripts/partner-images.cjs:  node scripts/customer-images.cjs
const sharp = require("sharp");

const DIR = "public/assets/photos";
const DARK = "#15171c";
const FEATHER = 3;

const PILL = [334, 288, 612, 334];
const TITLE = [176, 354, 676, 421];
const SUBTITLE = [128, 428, 722, 460];
const COLS = [[101, 385], [412, 685], [713, 980], [1006, 1279], [1307, 1582]];
const ROWS = [[584, 656], [733, 805]];
const BAR = [[163, 352], [468, 684], [801, 976], [1087, 1268], [1362, 1600]];
const BAR_Y = [862, 904];
// Whole-card extents of the bottom row (with the shadow), and the band that holds them.
const CARDS2 = [[93, 392], [404, 693], [704, 988], [1000, 1288], [1300, 1592]];
const BAND = [668, 818];

const COPY = {
  en: {
    title: "Customer Portal",
    subtitle: "A Unified, Intelligent Platform for ECM+ Customers",
    top: [["Intelligent Dashboard", "KPIs, alerts & overview"], ["Support Ticket\nManagement", "Create, track & escalate cases"], ["AI-Powered\nSupport Assistant", "Smart help & troubleshooting"], ["Knowledge &\nDocumentation Center", "Guides, FAQs & manuals"], ["License & Subscription\nManagement", "Renew, upgrade & monitor"]],
    bottom: [["Projects &\nEnvironments", "Milestones & deployments"], ["Software Downloads &\nRelease Notes", "Updates, patches & release notes"], ["Training &\nLearning Center", "Courses, demos & workshops"], ["Communication &\nFeedback", "Chat, announcements & feedback"]],
    bar5: "Greater Customer Value",
    ui: { projects: "Projects", training: "Training" },
  },
  ar: {
    title: "بوابة العملاء",
    subtitle: "منصة موحّدة وذكية لعملاء ⁦ECM+⁩",
    top: [null, null, null, null, ["إدارة التراخيص\nوالاشتراكات", "التجديد والترقية والمتابعة"]],
    bottom: [["المشاريع\nوبيئات العمل", "المراحل وعمليات النشر"], ["تنزيل التحديثات\nوملاحظات الإصدارات", "التحديثات والإصلاحات والملاحظات"], ["مركز التدريب\nوالتعلّم", "الدورات والعروض وورش العمل"], ["التواصل\nوالملاحظات", "المحادثة والإعلانات والملاحظات"]],
    bar5: "قيمة أكبر للعملاء",
    ui: { projects: "Projects", training: "Training" },
  },
  fr: {
    title: "Portail client",
    subtitle: "Une plateforme unifiée et intelligente pour les clients ECM+",
    top: [null, null, null, null, ["Licences et\nabonnements", "Renouveler, évoluer, suivre"]],
    bottom: [["Projets et\nenvironnements", "Jalons et déploiements"], ["Téléchargements et\nnotes de version", "Mises à jour et correctifs"], ["Centre de formation\net d’apprentissage", "Cours, démos et ateliers"], ["Communication\net retours", "Chat, annonces et retours"]],
    bar5: "Plus de valeur client",
    ui: { projects: "Projects", training: "Training" },
  },
  de: {
    title: "Kundenportal",
    subtitle: "Eine zentrale, intelligente Plattform für ECM+ Kunden",
    top: [null, null, null, null, ["Lizenzen und\nAbonnements", "Verlängern und upgraden"]],
    bottom: [["Projekte und\nUmgebungen", "Meilensteine, Deployments"], ["Downloads und\nRelease Notes", "Updates, Patches, Hinweise"], ["Schulungs- und\nLernzentrum", "Kurse, Demos, Workshops"], ["Kommunikation\nund Feedback", "Chat, News, Feedback"]],
    bar5: "Mehr Kundennutzen",
    ui: { projects: "Projects", training: "Training" },
  },
};

// Text on the laptop screen: [box, angle in degrees, colour, weight, size]. The screen is slightly tilted.
const SCREEN = {
  header: { box: [1150, 78, 1350, 122], angle: -4.5, color: "#ffffff", weight: "Bold", size: 34 },
  sideProjects: { box: [952, 264, 1012, 284], angle: -1, color: "#f1f1f1", weight: "Semi-Bold", size: 11 },
  sideTraining: { box: [946, 322, 996, 340], angle: -1, color: "#f1f1f1", weight: "Semi-Bold", size: 11 },
  tileProjects: { box: [1402, 306, 1452, 322], angle: -1, color: "#202020", weight: "Semi-Bold", size: 10 },
  tileTraining: { box: [1304, 364, 1352, 380], angle: -1, color: "#202020", weight: "Semi-Bold", size: 11 },
};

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

async function line(text, size, color, weight, [x0, y0, x1, y1], angle = 0) {
  const maxW = x1 - x0;
  const maxH = y1 - y0;
  const draw = (px) =>
    sharp({ text: { text: `<span foreground="${color}">${escape(text)}</span>`, font: `Segoe UI ${weight} ${px}`, dpi: 72, rgba: true } }).png().toBuffer({ resolveWithObject: true });
  let px = size;
  let out = await draw(px);
  while ((out.info.width > maxW || out.info.height > maxH) && px > 6) out = await draw(--px);
  let buf = out.data;
  let w = out.info.width;
  let h = out.info.height;
  if (angle) {
    const r = await sharp(buf).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer({ resolveWithObject: true });
    buf = r.data; w = r.info.width; h = r.info.height;
  }
  return { input: buf, left: Math.round(x0 + (maxW - w) / 2), top: Math.round(y0 + (maxH - h) / 2) };
}

async function build(lang) {
  const t = COPY[lang];
  const suffix = lang === "en" ? "" : `-${lang}`;
  const { data, info } = await sharp(`${DIR}/partner-portal${suffix}.webp`).raw().toBuffer({ resolveWithObject: true });
  const boxes = [TITLE, SUBTITLE];
  const layers = [];
  const cardText = (title, text, col, row) => {
    const [x0, x1] = COLS[col];
    const [y0, y1] = ROWS[row];
    boxes.push([x0, y0, x1, y1]);
    const parts = title.split("\n");
    const lineH = 23;
    const top = y0 + (y1 - y0 - (parts.length * lineH + 24)) / 2;
    parts.forEach((p, n) => layers.push(line(p, 21, DARK, "Bold", [x0, Math.round(top + n * lineH), x1, Math.round(top + (n + 1) * lineH + 4)])));
    const textTop = Math.round(top + parts.length * lineH + 3);
    layers.push(line(text, 17, "#2c2f36", "", [x0, textTop, x1, textTop + 24]));
  };
  layers.push(line(t.title, 62, DARK, "Heavy", TITLE));
  layers.push(line(t.subtitle, 25, "#33363d", "Semi-Bold", SUBTITLE));
  t.top.forEach((c, i) => { if (c) cardText(c[0], c[1], i, 0); });
  [0, 1, 3, 4].forEach((col, i) => cardText(t.bottom[i][0], t.bottom[i][1], col, 1));
  boxes.push([BAR[4][0], BAR_Y[0], BAR[4][1], BAR_Y[1]]);
  layers.push(line(t.bar5, 22, "#ffffff", "Semi-Bold", [BAR[4][0], BAR_Y[0], BAR[4][1], BAR_Y[1]]));
  // The laptop screen.
  for (const k of Object.keys(SCREEN)) boxes.push(SCREEN[k].box);
  const S = SCREEN;
  layers.push(line("Customer Portal", S.header.size, S.header.color, S.header.weight, S.header.box, S.header.angle));
  layers.push(line(t.ui.projects, S.sideProjects.size, S.sideProjects.color, S.sideProjects.weight, S.sideProjects.box, S.sideProjects.angle));
  layers.push(line(t.ui.training, S.sideTraining.size, S.sideTraining.color, S.sideTraining.weight, S.sideTraining.box, S.sideTraining.angle));
  layers.push(line(t.ui.projects, S.tileProjects.size, S.tileProjects.color, S.tileProjects.weight, S.tileProjects.box, S.tileProjects.angle));
  layers.push(line(t.ui.training, S.tileTraining.size, S.tileTraining.color, S.tileTraining.weight, S.tileTraining.box, S.tileTraining.angle));

  for (const box of boxes) erase(data, info.width, info.channels, box);
  const stage1 = await sharp(data, { raw: info }).composite(await Promise.all(layers)).png().toBuffer();

  // Remove the Developer card: crop the four cards that stay, clear the band, and set them down centred.
  const keep = [0, 1, 3, 4].map((c) => CARDS2[c]);
  const M = 10;
  const crops = [];
  for (const [x0, x1] of keep) {
    crops.push({ x0, w: x1 - x0, buf: await sharp(stage1).extract({ left: x0 - M, top: BAND[0], width: x1 - x0 + 2 * M, height: BAND[1] - BAND[0] }).ensureAlpha().raw().toBuffer() });
  }
  const { data: px, info: inf } = await sharp(stage1).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const ch = inf.channels;
  const [by0, by1] = BAND;
  const FX0 = 80, FX1 = 1612;
  for (let x = FX0; x < FX1; x++) {
    for (let c = 0; c < 3; c++) {
      const top = px[((by0 - 2) * inf.width + x) * ch + c];
      const bot = px[((by1 + 2) * inf.width + x) * ch + c];
      for (let y = by0; y < by1; y++) {
        px[(y * inf.width + x) * ch + c] = Math.round(top + ((bot - top) * (y - by0)) / (by1 - by0));
      }
    }
  }
  const gap = 16;
  const total = crops.reduce((s, c) => s + c.w, 0) + gap * (crops.length - 1);
  let left = Math.round((inf.width - total) / 2);
  const feather = 8;
  for (const c of crops) {
    const cw = c.w + 2 * M, chh = BAND[1] - BAND[0];
    for (let y = 0; y < chh; y++) {
      for (let x = 0; x < cw; x++) {
        const a = Math.min(1, (x + 1) / feather, (cw - x) / feather, (y + 1) / feather, (chh - y) / feather);
        const si = (y * cw + x) * 4;
        const di = ((BAND[0] + y) * inf.width + (left - M + x)) * ch;
        for (let k = 0; k < 3; k++) px[di + k] = Math.round(px[di + k] + (c.buf[si + k] - px[di + k]) * a);
      }
    }
    left += c.w + gap;
  }
  const file = `${DIR}/customer-portal${suffix}.webp`;
  await sharp(px, { raw: inf }).removeAlpha().webp({ quality: 90 }).toFile(file);
  console.log("wrote", file);
}

(async () => {
  for (const lang of Object.keys(COPY)) await build(lang);
})();
