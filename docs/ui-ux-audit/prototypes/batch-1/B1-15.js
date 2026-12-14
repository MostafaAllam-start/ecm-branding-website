// B1-15 Tell the CSS where the panel starts (the header's bottom edge on screen).
const header = document.querySelector(".site-header");
const setTop = () => document.documentElement.style.setProperty("--panel-top", `${Math.round(header.getBoundingClientRect().bottom)}px`);
setTop();
addEventListener("scroll", setTop, { passive: true });
addEventListener("resize", setTop);
document.querySelector(".nav-toggle")?.addEventListener("click", setTop, true);
