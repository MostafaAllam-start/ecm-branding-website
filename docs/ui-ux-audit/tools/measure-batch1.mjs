// Batch 1 measurements on the running site (read-only): contrast of shell text,
// keyboard order through the header, touch-target sizes, landmarks and logo size.
//   node measure-batch1.mjs > ../findings/batch-1-measurements.json
import { openBrowser } from "./mcp.mjs";

const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3000";

const PROBE = `() => {
  const parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const bgOf = (el) => { const stack = []; for (let n = el; n; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } const before = parse(getComputedStyle(n, "::before").backgroundColor || ""); if (before && before.a > 0.5 && getComputedStyle(n, "::before").content !== "none") { stack.push(before); if (before.a >= 1) break; } } let out = { r: 255, g: 255, b: 255, a: 1 }; for (let i = stack.length - 1; i >= 0; i--) out = blend(stack[i], out); return out; };
  const ratio = (el) => { const cs = getComputedStyle(el); const fg = parse(cs.color); const bg = bgOf(el); const c = blend(fg, bg); const L1 = lum(c), L2 = lum(bg); const r = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); return { ratio: +r.toFixed(2), size: cs.fontSize, weight: cs.fontWeight, color: cs.color }; };
  const name = (el) => (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 60);
  const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };

  const contrast = {};
  const sample = (label, sel) => { const el = [...document.querySelectorAll(sel)].find(vis); if (el) contrast[label] = { text: name(el), ...ratio(el) }; };
  sample("notice text", ".notice__text");
  sample("notice link", ".notice__link");
  sample("notice badge", ".notice__badge");
  sample("nav link", ".nav__link");
  sample("lang switch", ".lang-switch");
  sample("header CTA", ".header__cta");
  sample("footer tagline", ".footer__tagline");
  sample("footer CTC text", ".footer__ctc p");
  sample("footer column heading", ".footer__col h2");
  sample("footer link", ".footer__col a");
  sample("footer copyright", ".footer__bottom p");
  sample("footer legal link", ".footer__legal a");

  const box = (sel) => { const el = [...document.querySelectorAll(sel)].find(vis); if (!el) return null; const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
  const targets = {};
  for (const [k, s] of Object.entries({ logo: ".site-header .brand", navToggle: ".nav-toggle", langSwitch: ".header__quick .lang-switch, .header__utility .lang-switch", themeToggle: ".header__quick .theme-toggle, .header__utility .theme-toggle", cta: ".header__cta", noticeLink: ".notice__link", footerLink: ".footer__col a", footerLegal: ".footer__legal a" })) targets[k] = box(s);

  const logoImg = [...document.querySelectorAll(".site-header .ecmlogo__img")].find(vis);
  const layout = {
    viewport: innerWidth + "x" + innerHeight,
    noticeH: box(".notice")?.h, headerH: box(".site-header")?.h,
    logoRendered: logoImg ? { w: Math.round(logoImg.getBoundingClientRect().width), h: Math.round(logoImg.getBoundingClientRect().height), src: logoImg.currentSrc.split("/").pop() } : null,
    headerPosition: getComputedStyle(document.querySelector(".site-header")).position,
    footerLinks: document.querySelectorAll(".site-footer a").length,
    footerColumns: document.querySelectorAll(".footer__col").length,
    landmarks: { header: document.querySelectorAll("header").length, nav: [...document.querySelectorAll("nav")].map((n) => n.getAttribute("aria-label")), main: document.querySelectorAll("main").length, footer: document.querySelectorAll("footer").length },
    h1: [...document.querySelectorAll("h1")].map((h) => name(h)),
    footerHeadingLevels: [...new Set([...document.querySelectorAll(".site-footer h1,.site-footer h2,.site-footer h3,.site-footer h4")].map((h) => h.tagName))],
    duplicateFooterHrefs: (() => { const m = {}; for (const a of document.querySelectorAll(".site-footer a")) { const h = a.getAttribute("href"); m[h] = (m[h] || 0) + 1; } return Object.fromEntries(Object.entries(m).filter(([, n]) => n > 1)); })(),
    themeToggle: (() => { const t = document.querySelector(".theme-toggle"); return t ? { tag: t.tagName, label: t.getAttribute("aria-label"), pressed: t.getAttribute("aria-pressed") } : null; })(),
  };
  return JSON.stringify({ contrast, targets, layout });
}`;

const TABS = `async (page) => {
  const stops = [];
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press("Tab");
    stops.push(await page.evaluate(() => { const a = document.activeElement; if (!a) return null; const cs = getComputedStyle(a); const label = (a.getAttribute("aria-label") || a.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 40); return { tag: a.tagName.toLowerCase(), label, outline: cs.outlineStyle !== "none" ? cs.outlineWidth + " " + cs.outlineStyle + " " + cs.outlineColor : "none", boxShadow: cs.boxShadow !== "none" }; }));
  }
  return JSON.stringify(stops);
}`;

const run = async (b, path, [w, h], extra = "") => {
  await b.run(`async (page) => { await page.setViewportSize({ width: ${w}, height: ${h} }); await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto(${JSON.stringify(BASE + path)}, { waitUntil: "load", timeout: 120000 }); await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {}); await page.evaluate(() => localStorage.setItem("ecmplus-theme", "light")); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(500); ${extra} return "ok"; }`);
};
const result = async (b, code) => JSON.parse(JSON.parse((await b.run(code)).split("### Result")[1].split("###")[0].trim()));

const b = await openBrowser();
const out = {};
try {
  for (const [key, path, vp] of [["en-desktop", "/", [1440, 900]], ["en-mobile", "/", [390, 844]], ["ar-desktop", "/ar/", [1440, 900]]]) {
    await run(b, path, vp);
    out[key] = await result(b, `async (page) => page.evaluate(${PROBE})`);
  }
  await run(b, "/", [1440, 900]);
  out["en-desktop-tab-order"] = await result(b, TABS);
  await run(b, "/", [390, 844]);
  out["en-mobile-tab-order"] = await result(b, TABS);
} finally {
  await b.close();
}
console.log(JSON.stringify(out, null, 1));
