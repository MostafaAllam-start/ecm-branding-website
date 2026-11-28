"use client";

import { useState } from "react";

/** A password field with an eye button that shows or hides what was typed. */
export default function PasswordInput({ id, showLabel, hideLabel }: { id: string; showLabel: string; hideLabel: string }) {
  const [shown, setShown] = useState(false);
  const label = shown ? hideLabel : showLabel;
  return (
    // Left to right in every language, like the text typed into it, so the button stays at the text's end.
    <div className="password" dir="ltr">
      <input id={id} type={shown ? "text" : "password"} autoComplete="current-password" autoCapitalize="none" spellCheck={false} required />
      <button type="button" className="password__toggle" onClick={() => setShown((s) => !s)} aria-label={label} title={label} aria-controls={id}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M2.5 12S6 5.5 12 5.5 21.500 12 21.500 12 18 18.500 12 18.500 2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="3" />
          {shown ? <path d="M4 4l16 16" /> : null}
        </svg>
      </button>
    </div>
  );
}
