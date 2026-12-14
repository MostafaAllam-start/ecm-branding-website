// B1-13 Same company statement in both languages, built only from claims the site already
// makes (footer EN: Canadian company + exclusive agent; partners menu EN and footer AR:
// Arabic localization). Arabic wording needs a native reviewer's sign-off.
const ar = document.documentElement.lang === "ar";
const p = document.querySelector(".footer__ctc p");
if (p) {
  p.innerHTML = ar
    ? "<bdi>ECM Plus</bdi> شركة كندية، و<bdi>CTC MENA</bdi> وكيلها الحصري والمسؤولة عن تعريب المنتج."
    : "ECM Plus is a Canadian company. CTC MENA is its exclusive agent and handles the Arabic localization.";
}
