"use client";

// The top navigation bar from EcmIntegrationApi (frontend/src/components/NavProgress.tsx): same look and timing.
// This site navigates with plain links (full page loads), so the bar starts on a click that leaves the page
// and runs until the next document replaces this one.
import { bi } from "@/i18n";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/site";

// Quicker navigations show nothing.
const DELAY = 150;

const LABEL = bi("Loading the page", "جارٍ تحميل الصفحة");

/** Whether this click will replace the current document with another page of the site. */
function leavesPage(e: MouseEvent): boolean {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
  if (!(a instanceof HTMLAnchorElement) || a.hasAttribute("download")) return false;
  if (a.target && a.target !== "_self") return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  // Jumps within this page (#suite, #contact) don't load anything. The server adds trailing slashes.
  const path = (p: string) => p.replace(/\/+$/, "");
  return path(url.pathname) !== path(location.pathname) || url.search !== location.search;
}

/** A thin accent bar across the top while a navigation is in flight: it creeps towards the end. */
export default function NavProgress({ lang }: { lang: Lang }) {
  const [busy, setBusy] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // On window, so it runs after the page's own handlers have had the chance to cancel the click.
    const onClick = (e: MouseEvent) => {
      if (leavesPage(e)) setBusy(true);
    };
    // Back/forward cache restores the page as it was left, bar included.
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setBusy(false);
    };
    window.addEventListener("click", onClick);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    if (!busy || !bar) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grow = still
      ? bar.animate([{ opacity: 0, transform: "none" }, { opacity: 1, transform: "none" }], { duration: 200, delay: DELAY, fill: "forwards" })
      : bar.animate(
          [
            { opacity: 1, transform: "scaleX(0.08)" },
            { opacity: 1, transform: "scaleX(0.55)", offset: 0.15 },
            { opacity: 1, transform: "scaleX(0.92)" },
          ],
          { duration: 12_000, delay: DELAY, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "forwards" },
        );
    return () => grow.cancel();
  }, [busy]);

  return <div ref={barRef} className="nav-progress" role="progressbar" aria-label={LABEL[lang]} aria-hidden={!busy} />;
}
