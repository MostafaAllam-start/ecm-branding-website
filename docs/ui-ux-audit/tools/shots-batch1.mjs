// Batch 1 shot list: global branding, notice bar, header, menus, footer.
// Each shot: path, viewport, theme, an optional Playwright action (`act`, run with `page`)
// and what to capture (`clip`: "viewport", { top: px }, or { selector }).

export const VP = {
  desktop: [1440, 900],
  laptop: [1280, 800],
  tabletL: [1024, 768],
  tablet: [768, 1024],
  mobile: [390, 844],
};

const home = (lang) => (lang === "en" ? "/" : `/${lang}/`);
// Element shots of the footer: keep the sticky header from being painted over it (capture only).
const UNSTICK = `await page.addStyleTag({ content: ".site-header{position:relative!important}" });`;
const shots = [];
const add = (s) => shots.push({ theme: "light", clip: "viewport", ...s });

for (const lang of ["en", "ar"]) {
  for (const vp of Object.keys(VP)) add({ name: `${lang}-${vp}-top`, path: home(lang), vp });

  for (const [menu, sel] of [
    ["products", "button[aria-controls='menu-products']"],
    ["partners", "button[aria-controls='menu-partners']"],
    ["support", "button[aria-controls='menu-support']"],
  ]) {
    add({ name: `${lang}-desktop-menu-${menu}`, path: home(lang), vp: "desktop", act: `await page.click("${sel}"); await page.waitForTimeout(400);`, clip: { top: 720 } });
  }
  add({ name: `${lang}-desktop-menu-lang`, path: home(lang), vp: "desktop", act: `await page.locator(".header__utility .lang-switch").click(); await page.waitForTimeout(300);`, clip: { top: 420 } });
  add({ name: `${lang}-mobile-menu-open`, path: home(lang), vp: "mobile", act: `await page.click(".nav-toggle"); await page.waitForTimeout(400);` });
  add({ name: `${lang}-desktop-footer`, path: home(lang), vp: "desktop", act: UNSTICK, clip: { selector: "footer.site-footer" } });
  add({ name: `${lang}-mobile-footer`, path: home(lang), vp: "mobile", act: UNSTICK, clip: { selector: "footer.site-footer" } });
  // Only exists once a prototype adds the Sectors menu.
  add({ name: `${lang}-desktop-menu-sectors`, path: home(lang), vp: "desktop", afterOnly: true, act: `await page.click("button[aria-controls='menu-sectors']"); await page.waitForTimeout(400);`, clip: { top: 520 } });
}
// Arabic footer "Support centre" link: where does it land?
add({ name: "ar-footer-support-click", path: "/ar/", vp: "desktop", act: `const a = page.locator(".site-footer a[href*='support']").first(); await a.scrollIntoViewIfNeeded(); await Promise.all([page.waitForURL((u) => /support/.test(u.pathname), { timeout: 60000 }), a.click()]); await page.waitForLoadState("load"); await page.waitForTimeout(1500); await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });` });
add({ name: "en-laptop-menu-products", path: "/", vp: "laptop", act: `await page.click("button[aria-controls='menu-products']"); await page.waitForTimeout(400);` });

add({ name: "en-tablet-menu-open", path: "/", vp: "tablet", act: `await page.click(".nav-toggle"); await page.waitForTimeout(400);` });
add({ name: "en-tabletL-menu-open", path: "/", vp: "tabletL", act: `await page.click(".nav-toggle"); await page.waitForTimeout(400);` });
add({ name: "en-mobile-menu-products", path: "/", vp: "mobile", act: `await page.click(".nav-toggle"); await page.waitForTimeout(300); await page.click("button[aria-controls='menu-products']"); await page.waitForTimeout(400);` });
add({ name: "en-tablet-footer", path: "/", vp: "tablet", act: UNSTICK, clip: { selector: "footer.site-footer" } });
add({ name: "en-desktop-dark-top", path: "/", vp: "desktop", theme: "dark" });
add({ name: "en-mobile-dark-top", path: "/", vp: "mobile", theme: "dark" });
add({ name: "en-desktop-scrolled", path: "/", vp: "desktop", act: `await page.mouse.wheel(0, 1800); await page.waitForTimeout(800);` });
add({ name: "en-mobile-scrolled", path: "/", vp: "mobile", act: `await page.mouse.wheel(0, 1800); await page.waitForTimeout(800);` });
add({ name: "en-desktop-inner-documents", path: "/documents/", vp: "desktop" });
add({ name: "en-desktop-header-detail", path: "/", vp: "desktop", clip: { top: 110 } });
add({ name: "en-mobile-header-detail", path: "/", vp: "mobile", clip: { top: 140 } });

// Keyboard focus: tab until the wanted element has focus, then capture the header area.
const tabTo = (test) => `for (let i = 0; i < 40; i++) { await page.keyboard.press("Tab"); if (await page.evaluate(() => { const a = document.activeElement; return !!a && (${test}); })) break; } await page.waitForTimeout(250);`;
add({ name: "en-desktop-focus-skip", path: "/", vp: "desktop", act: tabTo(`a.classList.contains("skip-link")`), clip: { top: 140 } });
add({ name: "en-desktop-focus-products", path: "/", vp: "desktop", act: tabTo(`a.getAttribute("aria-controls") === "menu-products"`), clip: { top: 140 } });
add({ name: "en-desktop-focus-cta", path: "/", vp: "desktop", act: tabTo(`a.classList.contains("header__cta")`), clip: { top: 140 } });
add({ name: "en-desktop-focus-footer-link", path: "/", vp: "desktop", act: tabTo(`!!a.closest(".footer__nav")`) + ` await page.evaluate(() => document.activeElement.scrollIntoView({ block: "center" })); await page.waitForTimeout(250);` });

// Keyboard: open the language menu, step into it, press Escape. Where does focus land?
add({ name: "en-desktop-lang-escape", path: "/", vp: "desktop", act: tabTo(`a.tagName === "SUMMARY" && !!a.closest(".header__utility")`) + ` await page.keyboard.press("Enter"); await page.waitForTimeout(200); await page.keyboard.press("Tab"); await page.waitForTimeout(150); await page.keyboard.press("Escape"); await page.waitForTimeout(400);`, clip: { top: 140 } });
// A footer link that leads nowhere ("Submit a support ticket"), and an Arabic missing page.
add({ name: "en-404-desktop", path: "/support/tickets/new/", vp: "desktop", act: "await page.waitForTimeout(3000);" });
add({ name: "en-404-mobile", path: "/support/tickets/new/", vp: "mobile", act: "await page.waitForTimeout(3000);" });
add({ name: "ar-404-desktop", path: "/ar/support/tickets/", vp: "desktop", act: "await page.waitForTimeout(3000);" });

export const SHOTS = shots;
