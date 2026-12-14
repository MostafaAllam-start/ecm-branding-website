// B1-16 A direct link to the other main language, taken from the language menu's own
// links (same page in that language). Arabic on EN/FR/DE pages, English on Arabic pages.
const lang = document.documentElement.lang;
const target = lang === "ar" ? "en" : "ar";
const src = document.querySelector(`.header__utility .lang-menu a[lang='${target}']`);
const direct = (cls = "") => {
  const a = document.createElement("a");
  a.className = `lang-direct ${cls}`.trim();
  a.href = src.getAttribute("href");
  a.lang = target;
  a.hreflang = target;
  a.textContent = src.textContent;
  return a;
};
if (src) {
  const menu = document.querySelector(".header__utility .lang-menu");
  menu.parentElement.insertBefore(direct(), menu);
  // Phones and tablets: the same link as the first row of the menu panel.
  const panel = document.querySelector(".header__panel");
  const row = document.createElement("div");
  row.className = "panel-lang";
  row.append(direct());
  panel?.prepend(row);
}
document.querySelectorAll(".lang-switch").forEach((s) => {
  s.insertAdjacentHTML("afterbegin", `<svg class="icon lang-globe" aria-hidden="true" focusable="false"><use href="#i-globe"/></svg>`);
});
