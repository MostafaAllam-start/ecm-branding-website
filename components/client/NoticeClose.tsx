"use client";

/** Session key that keeps the announcement hidden; RootDocument's pre-paint script reads it. */
const NOTICE_KEY = "ecmplus-notice";

/**
 * Dismisses the announcement for the rest of the visit: the page hides it at once, and later
 * pages hide it before their first paint. Focus moves on to the header, where Tab would go next.
 */
export default function NoticeClose({ label }: { label: string }) {
  function dismiss() {
    try {
      sessionStorage.setItem(NOTICE_KEY, "closed");
    } catch {
      /* storage blocked: hidden on this page only */
    }
    document.documentElement.classList.add("notice-closed");
    document.querySelector<HTMLElement>(".site-header .brand")?.focus();
  }
  return (
    <button className="notice__close js-only" type="button" aria-label={label} onClick={dismiss}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
        <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
  );
}
