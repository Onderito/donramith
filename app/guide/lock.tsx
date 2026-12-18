"use client";

import { FormEvent, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import s from "./guide.module.css";

export function Lock() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [opening, startOpening] = useTransition();
  const busy = sending || opening;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setError("");
    setSending(true);
    try {
      const source = new URLSearchParams(window.location.search).get("from");
      const answer = await fetch("/api/guide", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, source }) });
      if (answer.ok) startOpening(() => router.refresh());
      else setError((await answer.json() as { error?: string }).error || "Something went wrong. Please try again.");
    } catch { setError("No connection. Please try again."); }
    setSending(false);
  }

  return <section>
    <form className={s.lock} onSubmit={submit} noValidate>
      <h2>Want to read the rest?</h2>
      <p>Type in your email and the whole guide opens right here.</p>
      <label htmlFor="guide-email">Your email address</label>
      <input id="guide-email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required value={email} onChange={event => setEmail(event.target.value)} aria-invalid={Boolean(error)} aria-describedby="guide-error guide-note" />
      <p className={s.error} id="guide-error" role="alert">{error}</p>
      <button type="submit" className={s.btn} disabled={busy}>{busy ? "Opening…" : "Read the rest"}</button>
      <p className={s.small} id="guide-note">I’ll also send you more valuable freebies. Don’t worry, no spam. You can unsubscribe anytime.</p>
    </form>
  </section>;
}
