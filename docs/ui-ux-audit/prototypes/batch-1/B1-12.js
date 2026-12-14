// B1-12 Reserve a place for real contact details under the company statement.
// Every value is a marked placeholder: ECM+ / CTC MENA must supply the actual details.
const ar = document.documentElement.lang === "ar";
const T = ar
  ? { h: "تواصل معنا", lines: ["[العنوان: بانتظار المحتوى]", "[الهاتف: بانتظار المحتوى]", "[البريد الإلكتروني: بانتظار المحتوى]"] }
  : { h: "Contact", lines: ["[Office address: content needed]", "[Phone: content needed]", "[Email: content needed]"] };
const ctc = document.querySelector(".footer__ctc");
ctc?.insertAdjacentHTML("afterend", `<address class="footer-contact" style="font-style:normal"><strong>${T.h}</strong>${T.lines.map((l) => `<span>${l}</span>`).join("")}</address>`);
