"use client";

import { useEffect, useRef, useState } from "react";

// "Free guide" in the top menu: opens a small box with the name of the guide and the link to it.
export function GuideMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!box.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);

  return <div className="guide-menu" ref={box}>
    <button type="button" className="guide-toggle" ref={toggle} aria-expanded={open} aria-controls="guide-pop" onClick={() => setOpen(value => !value)}>Free guide</button>
    <div className="guide-pop" id="guide-pop" hidden={!open}>
      <strong>From Hi to Her Number</strong>
      <p>How to go over, what to say, and what to say after that.</p>
      <a href="/guide">Read the free guide</a>
    </div>
  </div>;
}
