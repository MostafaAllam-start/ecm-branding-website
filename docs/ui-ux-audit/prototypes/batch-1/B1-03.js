// B1-03 Reorder the primary navigation (Products, Sectors, Partners, About us, then the
// portal menu) and add a Sectors menu that links to the existing home-page sector sections.
const ar = document.documentElement.lang === "ar";
const label = ar ? "القطاعات" : "Sectors";
const navList = document.querySelector(".nav__list");
const byControls = (id) => document.querySelector(`button[aria-controls='${id}']`)?.closest("li");
const about = [...navList.children].find((li) => !li.hasAttribute("data-menu"));
const products = byControls("menu-products");
const partners = byControls("menu-partners");
const support = byControls("menu-support");

// Sector links and labels come from the footer's Sectors column, so they stay in each language.
const sectorLinks = [...document.querySelectorAll(".footer__col a")].filter((a) => /#sector-/.test(a.getAttribute("href")));
const rows = sectorLinks.map((a) => `<li><a href="${a.getAttribute("href")}"><svg class="icon dropdown__icon" aria-hidden="true" focusable="false"><use href="#i-building"/></svg><span class="dropdown__t">${a.innerHTML}</span></a></li>`).join("");

const sectors = document.createElement("li");
sectors.className = "nav__item";
sectors.setAttribute("data-menu", "");
sectors.innerHTML = `<button class="nav__link nav__trigger" type="button" aria-expanded="false" aria-controls="menu-sectors">${label}<svg class="icon nav__chev" aria-hidden="true" focusable="false"><use href="#i-chev"/></svg></button>
<div class="menu-panel dropdown dropdown--sectors" id="menu-sectors"><ul class="dropdown__list dropdown__list--plain">${rows}</ul></div>`;

// The portal menu stays last, unless another proposal (B1-02) has already moved it out.
for (const li of [products, sectors, partners, about, support]) if (li && (li === sectors || navList.contains(li))) navList.append(li);

// The site's menu script was bound at load, so the new menu gets its own toggle.
const btn = sectors.querySelector("button");
const closeOthers = () => document.querySelectorAll(".nav__item.is-open").forEach((li) => {
  if (li === sectors) return;
  li.classList.remove("is-open");
  li.querySelector(".nav__trigger")?.setAttribute("aria-expanded", "false");
});
btn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = !sectors.classList.contains("is-open");
  closeOthers();
  sectors.classList.toggle("is-open", open);
  btn.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", (e) => {
  if (!sectors.contains(e.target)) { sectors.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sectors.classList.contains("is-open")) { sectors.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
});
