// B1-17 A "page not found" screen inside the site's own shell (prototype: borrows the
// stylesheet, sprite, header and footer from the home page of the same language). In the
// source this is app/not-found.tsx (and per-language versions) rendering <Shell>.
// Runs inside an async wrapper, so top-level await is fine.
const ar = location.pathname.startsWith("/ar/") || new URLSearchParams(location.search).get("lang") === "ar";
const home = ar ? "/ar/" : "/";
const html = await (await fetch(home)).text();
const doc = new DOMParser().parseFromString(html, "text/html");
if (document.querySelector(".site-header")) return; // only on a bare "not found" page
const loads = [...doc.querySelectorAll("link[rel='stylesheet']")].map((l) => new Promise((ok) => {
  const c = l.cloneNode(true); c.onload = c.onerror = ok; document.head.append(c);
}));
await Promise.all(loads);
document.documentElement.lang = ar ? "ar" : "en";
document.documentElement.dir = ar ? "rtl" : "ltr";
document.documentElement.className = doc.documentElement.className + " js";
const T = ar
  ? { h: "الصفحة غير موجودة", p: "الصفحة التي طلبتها غير موجودة على هذا الموقع. ربما نُقلت، أو أن الرابط قديم.", home: "الانتقال إلى الصفحة الرئيسية", demo: "اطلب عرضًا تجريبيًا" }
  : { h: "Page not found", p: "The page you asked for isn't on this site. It may have moved, or the link may be out of date.", home: "Go to the home page", demo: "Request a demo" };
const pick = (sel) => doc.querySelector(sel)?.outerHTML || "";
const sprite = [...doc.body.children].find((el) => el.tagName.toLowerCase() === "svg")?.outerHTML || "";
document.body.innerHTML = `${sprite}${pick(".notice")}${pick("header.site-header")}
<main id="main" class="nf"><div class="wrap nf__inner">
<p class="nf__code">404</p><h1 class="nf__h">${T.h}</h1><p class="nf__p">${T.p}</p>
<div class="nf__actions"><a class="btn btn--ink btn--lg" href="${home}">${T.home}</a><a class="btn btn--gold btn--lg" href="${home}#contact">${T.demo}</a></div>
</div></main>${pick("footer.site-footer")}`;
const style = document.createElement("style");
style.textContent = `.nf{padding-block:clamp(72px,12vw,140px);background:var(--bg)} .nf__inner{max-inline-size:640px} .nf__code{margin:0 0 8px;font:600 1rem/1 var(--font-mono);color:var(--gold-text)} .nf__h{margin:0 0 16px;font:700 clamp(2rem,4vw,2.75rem)/1.15 var(--font-head);color:var(--ink)} .nf__p{margin:0 0 32px;font-size:1.0625rem;line-height:1.6;color:var(--muted)} .nf__actions{display:flex;flex-wrap:wrap;gap:12px}`;
document.head.append(style);
