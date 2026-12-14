"use client";

import { useEffect } from "react";

/**
 * Header behaviour ported from main.js: the mobile disclosure and the click-toggled
 * dropdowns (Suite, Solutions). The markup is rendered by the server Header; this
 * island only toggles `is-open` and the aria state, so the page reads without it.
 */
export default function NavMenus() {
  useEffect(() => {
    const doc = document;
    const header = doc.querySelector<HTMLElement>(".site-header");
    const navToggle = doc.querySelector<HTMLElement>(".nav-toggle");
    const navPanel = navToggle ? doc.getElementById(navToggle.getAttribute("aria-controls") || "") : null;
    const desktop = window.matchMedia("(min-width: 1100px)");
    let navOpen = false;
    let openItem: HTMLElement | null = null;
    const cleanups: Array<() => void> = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const on = (t: EventTarget, type: string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn, opts);
      cleanups.push(() => t.removeEventListener(type, fn, opts));
    };

    // Below 1100px the menu panel starts under the bar, which sits lower while the announcement
    // is in view. The panel's height and the dimmed page are measured from that edge.
    const syncPanelTop = () => {
      if (header) header.style.setProperty("--panel-top", `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`);
    };

    const triggerOf = (item: HTMLElement) => item.querySelector<HTMLElement>(".nav__trigger");

    function closeMenu(item: HTMLElement | null, returnFocus: boolean) {
      if (!item) return;
      const button = triggerOf(item);
      item.classList.remove("is-open");
      if (button) {
        button.setAttribute("aria-expanded", "false");
        if (returnFocus) button.focus();
      }
      if (openItem === item) openItem = null;
    }

    function openMenu(item: HTMLElement) {
      if (openItem && openItem !== item) closeMenu(openItem, false);
      item.classList.add("is-open");
      triggerOf(item)?.setAttribute("aria-expanded", "true");
      openItem = item;
    }

    function setNav(open: boolean, returnFocus: boolean) {
      if (!navToggle || !navPanel) return;
      navOpen = open;
      navToggle.setAttribute("aria-expanded", String(open));
      navPanel.classList.toggle("is-open", open);
      header?.classList.toggle("nav-open", open);
      if (open) syncPanelTop();
      if (!open) {
        if (openItem) closeMenu(openItem, false);
        if (returnFocus) navToggle.focus();
      }
    }

    doc.querySelectorAll<HTMLElement>("[data-menu]").forEach((item) => {
      const button = triggerOf(item);
      const panel = button ? doc.getElementById(button.getAttribute("aria-controls") || "") : null;
      if (!button || !panel) return;

      on(button, "click", () => {
        if (item.classList.contains("is-open")) closeMenu(item, false);
        else openMenu(item);
      });

      // On desktop, tabbing out of an open menu closes it.
      on(item, "focusout", (event: FocusEvent) => {
        if (!desktop.matches) return;
        const next = event.relatedTarget as Node | null;
        if (next && !item.contains(next)) closeMenu(item, false);
      });

      // Following a link inside the menu closes it (and the mobile panel).
      on(panel, "click", (event: MouseEvent) => {
        if ((event.target as Element).closest("a")) {
          closeMenu(item, false);
          setNav(false, false);
        }
      });
    });

    if (navToggle && navPanel) {
      on(navToggle, "click", () => setNav(!navOpen, false));
      on(navPanel, "click", (event: MouseEvent) => {
        const link = (event.target as Element).closest("a");
        if (link && !link.closest(".menu-panel")) setNav(false, false);
      });
    }

    on(doc, "keydown", (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openItem) {
        closeMenu(openItem, true);
        event.preventDefault();
      } else if (navOpen) {
        setNav(false, true);
        event.preventDefault();
      }
    });

    on(doc, "click", (event: MouseEvent) => {
      const target = event.target as Node;
      if (openItem && !openItem.contains(target)) closeMenu(openItem, false);
      // A tap outside the header, or on the dimmed page under the open menu, closes the menu.
      const onScrim = target instanceof Element && target.classList.contains("nav-scrim");
      if (navOpen && header && (onScrim || !header.contains(target))) setNav(false, false);
    });

    const resync = () => { if (navOpen) syncPanelTop(); };
    on(window, "scroll", resync, { passive: true });
    on(window, "resize", resync);

    // The language menus are <details>: close them on an outside click and on Escape.
    const closeLangMenus = (keep?: Node) => doc.querySelectorAll<HTMLDetailsElement>(".lang-menu[open]").forEach((m) => {
      if (!keep || !m.contains(keep)) m.open = false;
    });
    on(doc, "click", (event: MouseEvent) => closeLangMenus(event.target as Node));
    on(doc, "keydown", (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Escape from inside a menu puts focus back on its button, not on a link that is now hidden.
      const from = doc.activeElement?.closest<HTMLDetailsElement>(".lang-menu[open]");
      closeLangMenus();
      from?.querySelector<HTMLElement>("summary")?.focus();
    });

    on(desktop, "change", () => {
      setNav(false, false);
      if (openItem) closeMenu(openItem, false);
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
