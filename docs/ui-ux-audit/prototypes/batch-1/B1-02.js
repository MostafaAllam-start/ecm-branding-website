// B1-02 Move the portal menu ("Support Portal") out of the primary navigation.
// Desktop: a "Sign in" menu in the utility area (support centre, customer portal,
// partner portal). Phones/tablets: a small group under the demo button.
const ar = document.documentElement.lang === "ar";
const T = ar
  ? { signin: "تسجيل الدخول", group: "للعملاء والشركاء", support: "مركز الدعم", supportHref: "/ar/support/" }
  : { signin: "Sign in", group: "Customers and partners", support: "Support centre", supportHref: "/support/" };

const trigger = document.querySelector("button[aria-controls='menu-support']");
const item = trigger && trigger.closest("li");
const utility = document.querySelector(".header__utility");
if (item && utility) {
  // Trigger label: icon + "Sign in" (keeps the chevron).
  const chev = trigger.querySelector(".nav__chev");
  trigger.textContent = "";
  trigger.insertAdjacentHTML("beforeend", `<svg class="icon signin__icon" aria-hidden="true" focusable="false"><use href="#i-key"/></svg>`);
  trigger.append(T.signin);
  if (chev) trigger.append(chev);
  const noJs = item.querySelector("a.nojs-only");
  if (noJs) noJs.textContent = T.signin;

  // Support centre as the first row of the menu.
  const list = item.querySelector(".dropdown__list");
  list.insertAdjacentHTML("afterbegin", `<li><a href="${T.supportHref}"><svg class="icon dropdown__icon" aria-hidden="true" focusable="false"><use href="#i-ticket"/></svg><span class="dropdown__t">${T.support}</span></a></li>`);

  // Move the whole item (its listeners stay bound) into the utility area.
  const ul = document.createElement("ul");
  ul.className = "signin-list";
  ul.append(item);
  utility.prepend(ul);

  // Phones/tablets: the utility area is hidden there, so repeat the links in the panel.
  const links = [...list.querySelectorAll("a")].map((a) => {
    const icon = a.querySelector("use")?.getAttribute("href") || "#i-key";
    return `<li><a href="${a.getAttribute("href")}"><svg class="icon" aria-hidden="true" focusable="false"><use href="${icon}"/></svg>${a.querySelector(".dropdown__t").textContent}</a></li>`;
  }).join("");
  const cta = document.querySelector(".header__cta");
  cta.insertAdjacentHTML("afterend", `<div class="mobile-signin"><p class="mobile-signin__h">${T.group}</p><ul>${links}</ul></div>`);
}
