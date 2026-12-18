"use client";

import { useEffect, useRef, useState } from "react";

type Copy = { k01: string; k02: string; k03: string; k04: string; k05: string; k06: string };

/** A floating "Ask ECM+" button that opens a small panel pointing at the assistant demo. */
type Question = { id: string; text: string };

export default function AskLauncher({ t, chatHref, contactHref, questions, questionsLabel }: { t: Copy; chatHref: string; contactHref: string; questions: Question[]; questionsLabel: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="ask" data-open={open ? "true" : "false"}>
      <div className="ask__panel" id="ask-panel" role="dialog" aria-label={t.k01} hidden={!open}>
        <div className="ask__head">
          <span className="ask__mark" aria-hidden="true">E</span>
          <div>
            <p className="ask__title">{t.k01}</p>
            <p className="ask__sub">{t.k02}</p>
          </div>
          <button type="button" className="ask__x" aria-label={t.k06} onClick={() => { setOpen(false); btn.current?.focus(); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div className="ask__body">
          <p>{t.k03}</p>
          <p className="ask__qh" id="ask-qh">{questionsLabel}</p>
          <ul className="ask__qs" aria-labelledby="ask-qh">
            {questions.map((q) => (
              <li key={q.id}>
                <a href={`${chatHref}?q=${q.id}#assistant`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                  <span>{q.text}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--gold" href={chatHref}>{t.k04}</a>
          <a className="ask__link" href={contactHref} onClick={() => setOpen(false)}>{t.k05}</a>
        </div>
      </div>
      <button ref={btn} type="button" className="ask__btn" aria-expanded={open} aria-controls="ask-panel" onClick={() => setOpen((v) => !v)}>
        <span className="ask__spark" aria-hidden="true">✦</span>
        {t.k01}
      </button>
    </div>
  );
}
