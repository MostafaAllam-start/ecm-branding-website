"use client";

import { useSyncExternalStore } from "react";

const THEME_KEY = "ecmplus-theme";
const THEME_COLORS = { light: "#F4F2EE", dark: "#10141B" } as const;
type Theme = "light" | "dark";

const listeners = new Set<() => void>();
// Set when the visitor uses a toggle on this page (kept in memory in case storage is blocked).
let explicitTheme = false;
let storageBound = false;

const current = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  listeners.forEach((l) => l());
}

/** Applies the theme as a circle that spreads out from the button, where the browser can. */
function reveal(theme: Theme, button: HTMLElement) {
  const root = document.documentElement;
  // Transitions stay off until the new colours are painted, so the page switches at once.
  const paint = () => {
    root.classList.add("theme-switching");
    apply(theme);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  };
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    paint();
    return;
  }
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  // Far enough to reach the corner furthest from the button.
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.style.setProperty("--theme-x", `${x}px`);
  root.style.setProperty("--theme-y", `${y}px`);
  root.style.setProperty("--theme-r", `${radius}px`);
  root.classList.add("theme-reveal");
  document.startViewTransition(paint).finished.finally(() => root.classList.remove("theme-reveal"));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!storageBound) {
    storageBound = true;
    // A choice made in another tab or template follows here, unless this page made its own.
    window.addEventListener("storage", (event) => {
      if (event.key !== THEME_KEY || explicitTheme) return;
      apply(event.newValue === "dark" ? "dark" : "light");
    });
  }
  // The pre-paint head script may have set data-theme before hydration.
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[current()]);
  return () => {
    listeners.delete(listener);
  };
}

/** Both header toggles share the one document-level theme; the name stays fixed, aria-pressed carries state. */
export default function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribe, current, () => "light" as Theme);
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-pressed={theme === "dark"}
      aria-label={label}
      title={label}
      onClick={(event) => {
        const next: Theme = current() === "dark" ? "light" : "dark";
        explicitTheme = true;
        // Lets the icon spin in from the first use on, not on page load.
        event.currentTarget.dataset.spin = "";
        reveal(next, event.currentTarget);
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch {
          // Storage blocked: the choice lasts for this page view.
        }
      }}
    >
      {/* Drawn here rather than from the sprite: these are filled, the sprite's icons are line icons. */}
      <svg className="theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="#E8C468">
        <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" fill="none" stroke="#E8C468" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4.5" />
      </svg>
      <svg className="theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="#64748B">
        <path d="M20.5 14.4A8.7 8.7 0 0 1 9.6 3.5a8.8 8.8 0 1 0 10.9 10.9z" />
      </svg>
    </button>
  );
}
