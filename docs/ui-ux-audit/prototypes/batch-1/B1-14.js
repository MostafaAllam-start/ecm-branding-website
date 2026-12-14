// B1-14 A compact "Request a demo" in the header bar below 1100 px (same label and
// target as the menu's button). Phones: theme toggle into the menu, short language code.
const ar = document.documentElement.lang === "ar";
const cta = document.querySelector(".header__cta");
const toggle = document.querySelector(".nav-toggle");
if (cta && toggle) {
  const a = document.createElement("a");
  a.className = "btn btn--gold header__cta-bar";
  a.href = cta.getAttribute("href");
  a.textContent = cta.textContent;
  toggle.parentElement.insertBefore(a, toggle);
}
document.querySelectorAll(".header__quick .lang-switch > span").forEach((s) => { s.dataset.short = ar ? "ع" : "EN"; });
if (innerWidth < 480) {
  const theme = document.querySelector(".header__quick .theme-toggle");
  const panel = document.querySelector(".header__panel");
  if (theme && panel) {
    const row = document.createElement("div");
    row.className = "panel-theme";
    row.append(theme, document.createTextNode(theme.getAttribute("aria-label") || ""));
    panel.append(row);
  }
}
