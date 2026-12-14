// B1-11 Arabic footer: point the support links at the Arabic pages that already exist
// (/ar/support/, /ar/support/login/) instead of the English pages with ?lang=ar.
if (document.documentElement.lang === "ar") {
  const map = { "/support?lang=ar": "/ar/support/", "/support/login?lang=ar": "/ar/support/login/" };
  document.querySelectorAll(".site-footer a").forEach((a) => {
    const to = map[a.getAttribute("href")];
    if (to) a.setAttribute("href", to);
  });
}
