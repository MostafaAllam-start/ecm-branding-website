// B1-04 Mark the menu trigger whose panel holds the current page.
// (In the source this is a `current` check in Header.tsx, the same one links.ts already does.)
document.querySelectorAll(".nav__item[data-menu]").forEach((li) => {
  if (li.querySelector(".menu-panel a[aria-current='page']")) {
    li.querySelector(".nav__trigger")?.classList.add("is-current");
  }
});
