"use client";

import { useState, type FormEvent, type ReactNode } from "react";

/**
 * The sign-in form. There is no sign-in service yet, so every attempt reports a wrong username or
 * password; nothing typed leaves the page. When a service exists, post to it from onSubmit and show
 * the message only when it rejects the details.
 */
export default function LoginForm({ labelledBy, error, children }: { labelledBy: string; error: string; children: ReactNode }) {
  const [failed, setFailed] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFailed(true);
  };

  return (
    // method="post": if the script hasn't loaded, nothing typed can end up in the address bar.
    <form method="post" onSubmit={onSubmit} onInput={() => setFailed(false)} aria-labelledby={labelledBy}>
      {/* Always present, so screen readers announce the message when it appears. */}
      <div role="alert">{failed ? <p className="login__error">{error}</p> : null}</div>
      {children}
    </form>
  );
}
