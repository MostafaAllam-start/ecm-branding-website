"use client";

/** Session key that keeps the announcement hidden; RootDocument's pre-paint script reads it. */
const NOTICE_KEY = "ecmplus-notice";

/** Folds the banner away (it fades while the page slides up), then calls `done`. */
function collapse(notice: HTMLElement, done: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    done();
    return;
  }
  notice.style.overflow = "hidden";
  notice
    .animate(
      [
        { height: `${notice.offsetHeight}px`, opacity: 1 },
        { height: "0px", opacity: 0 },
      ],
      { duration: 350, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" },
    )
    .addEventListener("finish", done);
}

/**
 * Dismisses the announcement for the rest of the visit: this page folds it away, and later
 * pages hide it before their first paint. Focus moves on to the header, where Tab would go next.
 */
export default function NoticeClose({ label }: { label: string }) {
  function dismiss(event: React.MouseEvent<HTMLButtonElement>) {
    try {
      sessionStorage.setItem(NOTICE_KEY, "closed");
    } catch {
      /* storage blocked: hidden on this page only */
    }
    const hide = () => document.documentElement.classList.add("notice-closed");
    const notice = event.currentTarget.closest<HTMLElement>(".notice");
    if (notice) collapse(notice, hide);
    else hide();
    document.querySelector<HTMLElement>(".site-header .brand")?.focus({ preventScroll: true });
  }
  return (
    <button className="notice__close js-only" type="button" aria-label={label} onClick={dismiss}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
        <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
  );
}
