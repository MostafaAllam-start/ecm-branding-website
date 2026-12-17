"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Tab = { id: string; label: string; title: string; text: string; href: string };

/** Accessible tabs (arrow keys, Home/End) that show one module per role. */
export default function RoleTabs({ tabs, label, cta }: { tabs: Tab[]; label: string; cta: string }) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => { const k = (n + tabs.length) % tabs.length; setI(k); refs.current[k]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const next = rtl ? "ArrowLeft" : "ArrowRight", prev = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === next) { e.preventDefault(); go(i + 1); }
    else if (e.key === prev) { e.preventDefault(); go(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(tabs.length - 1); }
  };
  return (
    <div className="rtabs">
      <div className="rtabs__list" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, n) => (
          <button key={t.id} ref={(el) => { refs.current[n] = el; }} role="tab" type="button" id={`rt-${t.id}`} aria-selected={i === n} aria-controls={`rp-${t.id}`} tabIndex={i === n ? 0 : -1} onClick={(e) => { setI(n); e.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest" }); }}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, n) => (
        <div key={t.id} className="rtabs__panel" role="tabpanel" id={`rp-${t.id}`} aria-labelledby={`rt-${t.id}`} hidden={i !== n}>
          <h3>{t.title}</h3>
          <p>{t.text}</p>
          <a className="btn btn--gold" href={t.href}>{cta}</a>
        </div>
      ))}
    </div>
  );
}
