"use client";

import { useEffect, useRef, useState } from "react";
import s from "./guide.module.css";

const shots = [
  { src: "/guide/session.webp", height: 330, alt: "Client message: I had a very good session today also bro. Appreciate you putting in so much effort with me! The way I feel about myself now, I am very happy with the direction I'm heading" },
  { src: "/guide/frame.webp", height: 556, alt: "Client message: Thank you again for getting me to understand and to execute the Frame and Qualification. Helped me to be more clear with my intent! Just so you know, no one ever broke it down to me like that. If you focus on your marketing a bit more, you can go so far!" },
  { src: "/guide/breakup.webp", height: 370, alt: "Client message: I felt so bad after this breakup and now I suddenly feel this renewed power. That's what is the best part of it. I hope I can turn into a man no woman can ever take control of ever again!" },
  { src: "/guide/bootcamp.webp", height: 292, alt: "Client message: Yo bro! Amazing bootcamp, will make sure to apply everything tomorrow" },
  { src: "/guide/beliefs.webp", height: 404, alt: "Client message: I have done huge leaps since working with you. I finally feel much better about myself. You changed the way I thought about a lot of things. Thank you for drilling me on my 'indian' limiting beliefs. Never thought getting dates is this simple" },
  { src: "/guide/mall.webp", height: 350, alt: "Client message: Hey brother, appreciate you breaking it to me. I made huge improvements so far. Went on a date yesterday directly from speaking to her at the mall. Looking forward to our call tomorrow" },
  { src: "/guide/dates.webp", height: 476, alt: "Client message: Hey bro went on 2 dates this week already!!! I was stuck listening to generic motivational dating content. Didn't know you could break it down as if it is science haha. You are the one that finally made it clear to me. Thanks man" },
];

export function Slider() {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ index: 0, start: true, end: false });

  const step = (el: HTMLUListElement) => (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      const index = end ? shots.length - 1 : Math.round(el.scrollLeft / step(el));
      const start = el.scrollLeft < 4;
      setAt(old => old.index === index && old.start === start && old.end === end ? old : { index, start, end });
    };
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  function go(direction: -1 | 1) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: (Math.round(el.scrollLeft / step(el)) + direction) * step(el), behavior: reduce ? "auto" : "smooth" });
  }

  return <div className={s.slider}>
    <ul className={s.slides} ref={track} tabIndex={0} aria-label="Client messages, swipe to see more">
      {shots.map(shot => <li key={shot.src}><img src={shot.src} width={640} height={shot.height} loading="lazy" alt={shot.alt} /></li>)}
    </ul>
    <div className={s.nav}>
      <button type="button" aria-label="Previous message" disabled={at.start} onClick={() => go(-1)}>←</button>
      <span className={s.dots} aria-hidden="true">{shots.map((shot, index) => <i key={shot.src} className={index === at.index ? s.on : undefined} />)}</span>
      <button type="button" aria-label="Next message" disabled={at.end} onClick={() => go(1)}>→</button>
    </div>
  </div>;
}
