// B1-01 Header logo: swap the light-theme image for the existing ECM+ mark.
// Dark theme keeps the current dark lockup: there is no dark version of the mark yet
// (asset gap, see the report).
const img = document.querySelector(".site-header .ecmlogo__img--light");
if (img) {
  img.removeAttribute("srcset");
  img.src = "/assets/brand/ecmplus-mark.png";
  img.classList.add("is-mark");
}
