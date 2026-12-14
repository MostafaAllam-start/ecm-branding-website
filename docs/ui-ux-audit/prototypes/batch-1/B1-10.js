// B1-10 Take out footer links whose pages do not exist in this site (Privacy, Terms,
// new ticket, ticket list, suggestions). The legal row comes back once the Privacy and
// Terms pages are written (content gap).
const dead = /\/(privacy|terms)\b|\/support\/(tickets|suggestions)/;
document.querySelectorAll(".site-footer a").forEach((a) => {
  if (dead.test(a.getAttribute("href") || "")) a.closest("li")?.remove();
});
const legal = document.querySelector(".footer__legal");
if (legal && !legal.children.length) legal.remove();
