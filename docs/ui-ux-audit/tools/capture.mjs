// Captures audit screenshots of the running site through Playwright MCP.
//   node capture.mjs before [shot-name ...]           -> screenshots/batch-1/before/
//   node capture.mjs after <ISSUE-ID> [shot-name ...] -> screenshots/batch-1/after/<ISSUE-ID>/
//   node capture.mjs implemented [shot-name ...]      -> screenshots/batch-1/implemented/ (the changed source, no overlays)
// "after" layers prototypes/batch-1/<ISSUE-ID>.css and .js onto the live page in the
// browser only. The site's source is never touched.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { openBrowser } from "./mcp.mjs";
import { SHOTS, VP } from "./shots-batch1.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const AUDIT = path.resolve(HERE, "..");
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const [mode = "before", ...rest] = process.argv.slice(2);
const issue = mode === "after" ? rest.shift() : null;
if (mode === "after" && !issue) throw new Error("after needs an issue id");

const protoDir = path.join(AUDIT, "prototypes", "batch-1");
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const css = issue ? read(path.join(protoDir, `${issue}.css`)) : "";
const js = issue ? read(path.join(protoDir, `${issue}.js`)) : "";
const manifest = issue ? JSON.parse(read(path.join(protoDir, "manifest.json")) || "{}") : {};

let names = rest.length ? rest : issue ? manifest[issue]?.shots || [] : SHOTS.filter((s) => mode === "implemented" || !s.afterOnly).map((s) => s.name);
const outDir = path.join(AUDIT, "screenshots", "batch-1", mode === "after" ? path.join("after", issue) : mode);
fs.mkdirSync(outDir, { recursive: true });

const fwd = (p) => p.split(path.sep).join("/");

const b = await openBrowser();
let ok = 0;
try {
  for (const name of names) {
    const s = SHOTS.find((x) => x.name === name);
    if (!s) { console.log(`skip ${name}: unknown shot`); continue; }
    const [w, h] = VP[s.vp];
    const file = fwd(path.join(outDir, `${name}.png`));
    const code = `async (page) => {
      await page.setViewportSize({ width: ${w}, height: ${h} });
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: ${JSON.stringify(s.theme)} });
      await page.goto(${JSON.stringify(BASE + s.path)}, { waitUntil: "load", timeout: 120000 });
      await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
      await page.evaluate((t) => localStorage.setItem("ecmplus-theme", t), ${JSON.stringify(s.theme)});
      await page.reload({ waitUntil: "load", timeout: 120000 });
      await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
      await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
      ${css ? `await page.addStyleTag({ content: ${JSON.stringify(css)} });` : ""}
      ${js ? `await page.evaluate(${JSON.stringify(`(async () => {\n${js}\n})()`)});` : ""}
      await page.waitForTimeout(500);
      ${s.act || ""}
      const clip = ${JSON.stringify(s.clip)};
      if (clip === "viewport") await page.screenshot({ path: ${JSON.stringify(file)} });
      else if (clip.top) await page.screenshot({ path: ${JSON.stringify(file)}, clip: { x: 0, y: 0, width: ${w}, height: Math.min(clip.top, ${h}) } });
      else if (clip.selector) { const el = page.locator(clip.selector).first(); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await el.screenshot({ path: ${JSON.stringify(file)} }); }
      return "ok";
    }`;
    try {
      await b.run(code);
      ok++;
      console.log(`ok   ${name}`);
    } catch (e) {
      console.log(`FAIL ${name}: ${e.message.slice(0, 300)}`);
    }
  }
} finally {
  await b.close();
}
console.log(`${ok}/${names.length} shots -> ${outDir}`);
