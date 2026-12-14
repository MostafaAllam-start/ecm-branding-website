// B1-05 Products menu in two columns, and one name for the four modules: the heading says
// "The suite", matching the footer column ("Suite"), the breadcrumb ("Suite") and the
// "Explore the suite" link. In the source this is a wrapper per column in Header.tsx.
const ar = document.documentElement.lang === "ar";
const panel = document.querySelector(".dropdown--suite");
if (panel) {
  const [h1, h2] = panel.querySelectorAll(":scope > p.dropdown__h");
  const [l1, l2] = panel.querySelectorAll(":scope > ul.dropdown__list");
  const all = panel.querySelector(":scope > .dropdown__all");
  h1.textContent = ar ? "المنظومة" : "The suite";
  const colA = document.createElement("div");
  colA.className = "dropdown__col dropdown__col--suite";
  colA.append(h1, l1);
  const colB = document.createElement("div");
  colB.className = "dropdown__col dropdown__col--solutions";
  colB.append(h2, l2, all);
  panel.append(colA, colB);
}
