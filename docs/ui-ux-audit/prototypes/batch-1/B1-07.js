// B1-07 A way to dismiss the announcement (remembered for the visit), and a landmark with
// a name so screen-reader users know what the strip is.
const ar = document.documentElement.lang === "ar";
const notice = document.querySelector(".notice");
if (notice) {
  const aside = document.createElement("aside");
  aside.className = notice.className;
  aside.setAttribute("aria-label", ar ? "إعلان" : "Announcement");
  aside.append(...notice.childNodes);
  notice.replaceWith(aside);
  const row = aside.querySelector(".notice__row");
  row.insertAdjacentHTML("beforeend", `<button class="notice__close" type="button" aria-label="${ar ? "إغلاق الإعلان" : "Dismiss announcement"}"><span aria-hidden="true">×</span></button>`);
  row.querySelector(".notice__close").addEventListener("click", () => {
    try { sessionStorage.setItem("ecmplus-notice", "closed"); } catch {}
    aside.remove();
  });
}
