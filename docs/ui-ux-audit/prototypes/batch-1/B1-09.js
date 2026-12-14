// B1-09 Rebuild the footer navigation from its own links (labels and targets stay in each
// language): Products, Sectors, Resources, Company, Customers and partners. The three
// contact-form links leave the Resources list for one closing call to action, where the two
// that open the form (not a download) say so: "Ask for the overview".
const ar = document.documentElement.lang === "ar";
const T = ar
  ? { products: "المنتجات", sectors: "القطاعات", resources: "الموارد", company: "الشركة", customers: "العملاء والشركاء", partners: "الشركاء",
      ctaT: "تواصل مع فريق <bdi>ECM+</bdi>", ctaD: "اطلب عرضًا تجريبيًا، أو النظرة العامة على المنتج ودليل التكامل.",
      askOverview: "اطلب النظرة العامة", askGuide: "اطلب دليل التكامل" }
  : { products: "Products", sectors: "Sectors", resources: "Resources", company: "Company", customers: "Customers and partners", partners: "Partners",
      ctaT: "Talk to the ECM+ team", ctaD: "Request a demo, or ask for the product overview and the integration guide.",
      askOverview: "Ask for the overview", askGuide: "Ask for the integration guide" };

const nav = document.querySelector(".footer__nav");
const links = [...nav.querySelectorAll("a")];
const href = (a) => a.getAttribute("href") || "";
const find = (re, from = links) => from.filter((a) => re.test(href(a)));
const colLinks = (i) => [...nav.querySelectorAll(".footer__col")[i].querySelectorAll("a")];
const item = (a) => `<li><a href="${href(a)}"${a.dataset.prefill ? ` data-prefill="${a.dataset.prefill.replace(/"/g, "&quot;")}"` : ""}${a.rel ? ` rel="${a.rel}"` : ""}>${a.innerHTML}</a></li>`;
const plain = (h, text) => `<li><a href="${h}">${text}</a></li>`;

// Existing columns, by position: 0 Suite, 1 Solutions, 2 Sectors, 3 Resources, 4 Client portal, 5 Company.
const suite = colLinks(0), solutions = colLinks(1), sectors = colLinks(2), resources = colLinks(3), portal = colLinks(4), company = colLinks(5);
const contactForm = resources.filter((a) => /#contact$/.test(href(a)));   // overview, integration guide, demo
const learn = resources.filter((a) => !/#contact$/.test(href(a)));

// Header targets reused for the new rows.
const partnersAll = document.querySelector("#menu-partners .dropdown__all");
const portals = [...document.querySelectorAll("#menu-support .dropdown__list a")];

const cols = [
  [T.products, [...suite, ...solutions].map(item)],
  [T.sectors, sectors.map(item)],
  [T.resources, learn.map(item)],
  [T.company, [
    item(company[0]),                                                     // About
    partnersAll ? plain(partnersAll.getAttribute("href"), T.partners) : "",
    item(company[1]),                                                     // News
    item(company[2]),                                                     // CTC MENA
    item(company[3]),                                                     // Contact
  ]],
  [T.customers, [
    item(portal[0]),                                                      // Support centre
    ...portals.map((a) => plain(a.getAttribute("href"), a.querySelector(".dropdown__t").textContent)).reverse(),
  ]],
];
nav.innerHTML = cols.map(([t, rows]) => `<div class="footer__col"><h2>${t}</h2><ul>${rows.join("")}</ul></div>`).join("");

// Closing call to action above the columns.
const [overview, guide, demo] = contactForm;
const wrap = document.querySelector(".site-footer .wrap");
wrap.insertAdjacentHTML("afterbegin", `<div class="footer-cta">
  <div><p class="footer-cta__t">${T.ctaT}</p><p class="footer-cta__d">${T.ctaD}</p></div>
  <div class="footer-cta__actions">
    <a class="btn btn--gold" href="${href(demo)}">${demo.innerHTML}</a>
    <a class="btn btn--ghost-light" href="${href(overview)}" data-prefill="${(overview.dataset.prefill || "").replace(/"/g, "&quot;")}">${T.askOverview}</a>
    <a class="btn btn--ghost-light" href="${href(guide)}" data-prefill="${(guide.dataset.prefill || "").replace(/"/g, "&quot;")}">${T.askGuide}</a>
  </div>
</div>`);
