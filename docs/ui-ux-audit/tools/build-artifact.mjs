// Builds docs/ui-ux-audit/artifact/index.html (a before/after review page) from the Batch 1
// report and the screenshots. Text comes from batch-1-global.md, so the page and the report
// always say the same thing; screenshots are converted to WebP into artifact/img/.
//   node build-artifact.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const repo = path.resolve(root, "..", "..");
const sharp = createRequire(path.join(repo, "package.json"))("sharp");

const report = fs.readFileSync(path.join(root, "batch-1-global.md"), "utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "prototypes/batch-1/manifest.json"), "utf8"));
const template = fs.readFileSync(path.join(root, "artifact/template.html"), "utf8");
const shotsDir = path.join(root, "screenshots/batch-1");
const outDir = path.join(root, "artifact");

// ---- tiny Markdown subset: paragraphs, nested "-" / "1." lists, **bold**, `code`, [text](#anchor)
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\[([^\]]+)\]\((#[a-z0-9-]+)\)/g, '<a href="$2">$1</a>');
function md(text) {
  let html = "", para = [];
  const stack = [];
  const flush = () => { if (para.length) { html += `<p>${inline(para.join(" "))}</p>`; para = []; } };
  const closeTo = (lvl) => { while (stack.length && stack.at(-1) > lvl) { html += "</li></ul>"; stack.pop(); } };
  for (const raw of text.split("\n")) {
    if (!raw.trim()) { flush(); continue; }
    const m = raw.match(/^(\s*)(?:- |\d+\. )(.*)$/);
    const ind = raw.match(/^\s*/)[0].length / 2;
    if (m) {
      flush();
      const lvl = m[1].length / 2;
      closeTo(lvl);
      if (!stack.length || stack.at(-1) < lvl) { html += "<ul><li>"; stack.push(lvl); } else html += "</li><li>";
      html += inline(m[2]);
    } else if (stack.length && ind > stack.at(-1)) {
      html += " " + inline(raw.trim());
    } else {
      closeTo(-1);
      para.push(raw.trim());
    }
  }
  flush(); closeTo(-1);
  return html;
}
const between = (a, b) => { const i = report.indexOf(a); const j = report.indexOf(b, i + a.length); return report.slice(i + a.length, j).trim(); };

// ---- summary rows
const summary = {};
for (const m of report.matchAll(/^\| \[(B1-\d+)\]\(#b1-\d+\) \| (.+?) \| (.+?) \| (P\d) \| (.+?) \| (.+?) \| (.+?) \|$/gm)) {
  summary[m[1]] = { title: m[2], section: m[3], pri: m[4], impact: m[5], complexity: m[6] };
}
const order = Object.keys(summary);

// ---- issue sections and their fields
const SKIP = /^(Original screenshots?|Proposed after screenshots?)$/;
const issues = {};
for (const m of report.matchAll(/<a id="(b1-\d+)"><\/a>\n### (B1-\d+) · ([^\n]+)\n\n([\s\S]*?)(?=\n<a id="b1-|\n---\n)/g)) {
  const fields = [];
  for (const line of m[4].split("\n")) {
    const f = line.match(/^- \*\*([^*]+?):\*\* ?(.*)$/);
    if (f) fields.push({ label: f[1], lines: [f[2]] });
    else if (fields.length) fields.at(-1).lines.push(line.replace(/^ {2}/, ""));
  }
  issues[m[2]] = { title: m[3], fields: fields.filter((f) => !SKIP.test(f.label)).map((f) => ({ label: f.label, html: md(f.lines.join("\n")) })) };
}

// ---- shot labels
const LANG = { en: "English", ar: "Arabic" };
const VP = { desktop: "desktop 1440", laptop: "laptop 1280", tabletL: "tablet landscape 1024", tablet: "tablet 768", mobile: "phone 390" };
const VIEW = {
  top: "top of page", "header-detail": "header close-up", "menu-products": "Products menu", "menu-support": "Support menu",
  "menu-sectors": "Sectors menu", "menu-partners": "Partners menu", "menu-open": "menu open", footer: "footer", scrolled: "after scrolling",
  "inner-documents": "Documents page", "lang-escape": "Escape in language menu", "footer-support-click": "footer support link clicked",
};
function label(name) {
  if (name === "ar-footer-support-click") return "Arabic, footer link clicked";
  const m = name.match(/^(en|ar)-(?:404-(desktop|mobile)|(desktop|laptop|tabletL|tablet|mobile)-(.+))$/);
  if (!m) return name;
  if (m[2]) return `${LANG[m[1]]}, ${VP[m[2]]}, missing page`;
  let view = VIEW[m[4]] || m[4];
  if (m[3] === "mobile" && m[4] === "menu-products") view = "menu, Products expanded";
  return `${LANG[m[1]]}, ${VP[m[3]]}, ${view}`;
}

// ---- images
const sizes = {};
async function webp(src, rel) {
  const dest = path.join(outDir, "img", rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const info = await sharp(src).webp({ quality: 80, effort: 5 }).toFile(dest);
  sizes[rel] = [info.width, info.height];
  return rel;
}
fs.rmSync(path.join(outDir, "img"), { recursive: true, force: true });
const shots = {};
for (const [id, { shots: names }] of Object.entries(manifest)) {
  shots[id] = [];
  for (const name of names) {
    const b = path.join(shotsDir, "before", `${name}.png`);
    const a = path.join(shotsDir, "after", id, `${name}.png`);
    const before = fs.existsSync(b) ? (sizes[`b/${name}.webp`] ? `b/${name}.webp` : await webp(b, `b/${name}.webp`)) : null;
    const after = await webp(a, `a/${id}/${name}.webp`);
    shots[id].push({ name, label: label(name), before, after });
  }
}

// ---- markup
const pri = { P1: "Blocks a visitor or loses a lead", P2: "Weakens trust or wayfinding", P3: "Polish and accessibility detail" };
const img = (rel, alt, cls = "") => { const [w, h] = sizes[rel]; return `<img${cls ? ` class="${cls}"` : ""} src="img/${rel}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`; };
function pair(id, s) {
  const [w, h] = sizes[s.after];
  const shape = w / h > 1.25 ? "wide" : "tall";
  const fig = (rel, which) => rel
    ? `<figure><figcaption>${which}</figcaption><button class="zoom" type="button" data-src="img/${rel}" data-which="${which}" aria-label="${which}: open full size">${img(rel, `${which}: ${s.label}`)}</button></figure>`
    : `<figure><figcaption>${which}</figcaption><div class="none">Not on the current site: this is new.</div></figure>`;
  return `<div class="pair ${shape}">${fig(s.before, "Before")}${fig(s.after, "After")}</div>`;
}
function viewer(id) {
  const list = shots[id];
  const tabs = list.length > 1
    ? `<div class="tabs" role="group" aria-label="Screens for ${id}">${list.map((s, i) => `<button type="button" class="tab" aria-pressed="${i === 0}" data-i="${i}">${esc(s.label)}</button>`).join("")}</div>`
    : `<p class="one">${esc(list[0].label)}</p>`;
  return `<div class="viewer" data-id="${id}">${tabs}<div class="stage">${pair(id, list[0])}</div></div>`;
}
const MAIN = ["Problem", "Why it matters"];
const SIDE = ["Recommended improvement", "Expected impact", "Implementation complexity"];
function card(id) {
  const s = summary[id], it = issues[id];
  const f = (l) => it.fields.find((x) => x.label === l);
  const where = f("Page and section");
  const status = f("Approval status");
  const extra = it.fields.filter((x) => ![...MAIN, ...SIDE, "Page and section", "Approval status", "Prototype"].includes(x.label));
  const block = (x) => x ? `<h4>${esc(x.label)}</h4>${x.html}` : "";
  const note = status ? status.html.replace(/^<p>Pending approval( \(and pending content\))?\.\s*/, "<p>").replace(/^<p><\/p>$/, "") : "";
  const proto = f("Prototype");
  return `<article class="issue" id="${id.toLowerCase()}" data-p="${s.pri}">
<header><h3><span class="id">${id}</span> ${inline(s.title)}</h3>
<ul class="tags"><li class="pri ${s.pri.toLowerCase()}" title="${pri[s.pri]}">${s.pri}</li><li>${esc(s.section)}</li><li>Impact: ${esc(s.impact.toLowerCase())}</li><li>Complexity: ${esc(s.complexity.toLowerCase())}</li></ul>
${where ? `<div class="where">${where.html.replace(" · ", ": ").replace(/^<p>(.)/, (m, c) => "<p>" + c.toUpperCase())}</div>` : ""}</header>
${viewer(id)}
<div class="cols"><div>${MAIN.map((l) => block(f(l))).join("")}</div><div>${SIDE.map((l) => block(f(l))).join("")}${extra.map(block).join("")}${proto ? `<p class="proto">Prototype files: ${proto.html.replace(/^<p>|<\/p>$/g, "")}</p>` : ""}</div></div>
<fieldset class="decide"><legend>Your decision on ${id}</legend>
${["approve", "hold", "reject"].map((v) => `<input type="radio" name="d-${id}" id="d-${id}-${v}" value="${v}"><label for="d-${id}-${v}">${v[0].toUpperCase() + v.slice(1)}</label>`).join("")}
${note && note !== "<p></p>" ? `<div class="note">${note}</div>` : ""}</fieldset>
</article>`;
}

const heur = [...report.matchAll(/^\| (\d+) \| (.+?) \| (\d|n\/a) \| (.+?) \|$/gm)].map((m) => ({ n: m[1], name: m[2], score: m[3], by: m[4] }));
const heurHtml = heur.map((h) => `<div class="hrow"><span class="hn">${esc(h.name)}</span><span class="hbar">${h.score === "n/a" ? `<span class="na">n/a</span>` : `<span style="width:${(+h.score / 4) * 100}%"></span>`}</span><span class="hs">${h.score === "n/a" ? "" : `${h.score}/4`}</span><span class="hby">${inline(h.by)}</span></div>`).join("");
const gaps = [...report.matchAll(/^\| (CG-\d+) \| (.+?) \| (.+?) \|$/gm)].map((m) => `<tr><td>${m[1]}</td><td>${inline(m[2])}</td><td>${inline(m[3])}</td></tr>`).join("");
const counts = order.reduce((a, id) => (a[summary[id].pri]++, a), { P1: 0, P2: 0, P3: 0 });

let html = template
  .replaceAll("{{COUNT}}", String(order.length))
  .replace("{{P1}}", counts.P1).replace("{{P2}}", counts.P2).replace("{{P3}}", counts.P3)
  .replace("{{P1W}}", (counts.P1 / order.length) * 100).replace("{{P2W}}", (counts.P2 / order.length) * 100).replace("{{P3W}}", (counts.P3 / order.length) * 100)
  .replace("{{HERO}}", `${img("b/en-desktop-top.webp", "Current site: top of the English home page at 1440 px")}${img("a/B1-ALL/en-desktop-top.webp", "The same page with all proposals applied", "aft")}`)
  .replace("{{ISSUES}}", order.map(card).join("\n"))
  .replace("{{COMBINED}}", viewer("B1-ALL"))
  .replace("{{VERDICT}}", md(between("### Verdict", "### Heuristic scores")))
  .replace("{{HEUR}}", heurHtml)
  .replace("{{LOAD}}", md(report.match(/^- \*\*Cognitive load:\*\*[\s\S]*?(?=\n\n)/m)[0]))
  .replace("{{DETECTOR}}", md(between("### Detector results (Assessment B)", "### Strengths to keep")))
  .replace("{{STRENGTHS}}", md(between("### Strengths to keep", "### Not counted as an issue")))
  .replace("{{NOTCOUNTED}}", md(between("### Not counted as an issue", "\n---\n")))
  .replace("{{GAPS}}", gaps)
  .replace("{{DEFERRED}}", md(between("## Deferred to later batches", "## Reproducing the screenshots")))
  .replace("{{SHOTS}}", JSON.stringify(Object.fromEntries(Object.entries(shots).map(([id, l]) => [id, l.map((s) => ({ ...s, ws: sizes[s.after], bs: s.before ? sizes[s.before] : null }))]))).replace(/</g, "\\u003c"));
fs.writeFileSync(path.join(outDir, "index.html"), html);

const files = fs.readdirSync(path.join(outDir, "img"), { recursive: true }).filter((f) => f.endsWith(".webp"));
const bytes = files.reduce((n, f) => n + fs.statSync(path.join(outDir, "img", f)).size, 0);
console.log(`index.html ${(fs.statSync(path.join(outDir, "index.html")).size / 1024).toFixed(0)} KB, ${files.length} images, ${(bytes / 1048576).toFixed(1)} MB`);
console.log("issues:", order.length, "parsed sections:", Object.keys(issues).length, "unfilled:", (html.match(/\{\{[A-Z0-9]+\}\}/g) || []).join(" ") || "none");
