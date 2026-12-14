// B1-18 Escape inside the language menu returns focus to its trigger (the <summary>)
// instead of dropping it on <body>. In the source: one line in NavMenus.tsx's
// closeLangMenus, focusing the summary when focus was inside the menu.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const menu = document.activeElement?.closest?.(".lang-menu");
  if (menu) setTimeout(() => menu.querySelector("summary")?.focus(), 0);
}, true);
