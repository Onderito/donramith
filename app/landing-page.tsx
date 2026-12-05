"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { AsYouType, CountryCode, getCountries, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js";
import { BookOpen, Briefcase, CheckCircle2, Dices, Eye, Laptop, MapPin, MessageSquare, Plane, UserRound, XCircle } from "lucide-react";
import Image from "next/image";
import Script from "next/script";
import { FormEvent, Fragment, useEffect, useRef, useState } from "react";

const challenges = [
  "I struggle with the open (Approach Anxiety)",
  "I do not know what to say",
  "My conversations are too platonic",
  "I lack confidence",
  "Other",
];
const importanceLevels = ["Very important", "Important", "Not important"];
const budgets = [
  "I am ready and able to invest $5,000+ USD for maximum 1-on-1 support.",
  "I can comfortably invest $3,000 USD to get fully transformed.",
  "It's a stretch, but I can invest $1,000 – $2,500 USD right now.",
  "My budget is around $500 USD to get started.",
  "I DON'T have the finances to invest in myself.",
];
type ApplicationData = { firstName: string; lastName: string; email: string; phone: string; instagram: string; challenge: string; importance: string; budget: string };
const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL || "https://calendly.com/don-ramith7/30min";
const calendarEmbedUrl = new URL(calendarUrl);
const usesCalendly = ["calendly.com", "www.calendly.com"].includes(calendarEmbedUrl.hostname);
if (usesCalendly) calendarEmbedUrl.searchParams.set("hide_event_type_details", "1");
type CalendlyWindow = Window & { Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void } };

const initialForm: ApplicationData = { firstName: "", lastName: "", email: "", phone: "", instagram: "", challenge: "", importance: "", budget: "" };
const testimonials = ["1.mp4", "6.mp4", "2.mp4", "diego.mp4", "3.mp4", "5.mp4"];
const painPoints = [
  { Icon: Eye, title: "You see her. You don’t go.", description: "Your heart races. You find a reason to wait. Then she’s gone, and you think about her for the rest of the day." },
  { Icon: Briefcase, title: "Confident at work. Not with her.", description: "You lead meetings and make big calls. But next to a woman you like, you go quiet and doubt every word." },
  { Icon: MessageSquare, title: "You don’t know what to say", description: "When you do talk, it turns into small talk, goes nowhere, or ends in the friend zone." },
  { Icon: BookOpen, title: "You know the theory", description: "You’ve watched the videos. You know exactly what you should do. You just never do it." },
  { Icon: Dices, title: "Luck, not skill", description: "Every woman you’ve dated came by luck. School, friends, an app match. You’ve never really chosen." },
  { Icon: UserRound, title: "You think you’re “not the type”", description: "Not tall enough. Not good looking enough. Wrong background. You think looks decide it. They don’t." },
];
const ways = [
  { Icon: Laptop, title: "Online · 3 months", description: "12 weekly calls with me on the Charisma Ladder. A new challenge every week, WhatsApp me anytime, and my 4 core trainings. Works wherever you live." },
  { Icon: MapPin, title: "Bali · 3 days in person", description: "Out in the real world, with me right next to you. A one hour talk, then three hours of approaching together, with feedback after every round. You fly home with a plan for the next 8 to 12 weeks." },
  { Icon: Plane, title: "Both", description: "Three days in Bali to break the fear fast. Then three months online to make it stick." },
];
const fitItems = [
  "You’re successful at work, but go quiet around women you like",
  "You see a woman you’re attracted to and talk yourself out of it",
  "You know the theory from YouTube, but never act on it",
  "Your dating life so far came by luck, not by choice",
  "You feel you’re “not the type”. Not tall enough, not good looking enough, wrong background",
  "You’re ready to take on a real challenge every week",
];
const notFitItems = [
  "You want pickup lines, scripts or quick tricks",
  "You want results without doing the challenges",
  "You expect confidence to show up without some discomfort",
  "You’re not ready to invest in yourself right now",
];
const howItWorks = [
  { title: "1 · Go", description: "Every week you get one challenge, built for exactly where you are. Then you go out and do it. For real, in your own city." },
  { title: "2 · Break it down", description: "Together we look at what happened. What worked, what didn’t, and why. No guessing." },
  { title: "3 · Level up", description: "Your next challenge is one step higher. Small steps, every single week, until the fear is mostly gone." },
  { title: "The top · Choose from abundance", description: "You can walk up to almost any woman you like. You know what to say, when and why. And you decide who you date." },
];
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const countries = getCountries().map(code => ({ code, name: regionNames.of(code) || code, callingCode: getCountryCallingCode(code) })).sort((a, b) => a.name.localeCompare(b.name));
const isValidEmail = (value: string) => {
  const email = value.trim();
  const [local, domain, ...extra] = email.split("@");
  return email.length <= 254 && !extra.length && Boolean(local && domain) && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..") && /^[^\s@]+\.[^\s@]{2,}$/.test(domain);
};

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: .25 });

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function BookingCalendar() {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loadingTimedOut, setLoadingTimedOut] = useState(false);

  useEffect(() => {
    if (ready || failed) return;
    const timeout = window.setTimeout(() => setLoadingTimedOut(true), 15000);
    return () => window.clearTimeout(timeout);
  }, [ready, failed]);

  useEffect(() => {
    if (!usesCalendly) return;
    const onMessage = (event: MessageEvent) => {
      const frame = container.current?.querySelector("iframe");
      if (event.origin !== calendarEmbedUrl.origin || !frame || event.source !== frame.contentWindow) return;
      if (event.data?.event === "calendly.event_type_viewed") setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  function initialize() {
    const parentElement = container.current;
    const calendly = (window as CalendlyWindow).Calendly;
    if (!parentElement || !calendly || parentElement.querySelector("iframe")) return;
    calendly.initInlineWidget({ url: calendarEmbedUrl.toString(), parentElement });
    const frame = parentElement.querySelector("iframe");
    if (frame) { frame.title = "Book your strategy session"; frame.loading = "eager"; }
  }

  const loading = !ready && !failed && !loadingTimedOut;
  return <div className="calendar-shell" aria-busy={loading}>
    {(loading || failed) && <div className="calendar-loading" role="status" aria-live="polite">
      {!failed && <span className="calendar-spinner" aria-hidden="true" />}
      <strong>{failed ? "Calendar unavailable" : "Calendar loading"}</strong>
      <p>{failed ? "Use the link above to open the calendar and choose your time." : "Finding available times for your strategy call…"}</p>
    </div>}
    {usesCalendly ? <>
      <div className="calendar-embed" ref={container} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" onReady={initialize} onError={() => setFailed(true)} />
    </> : <iframe src={calendarUrl} title="Book your strategy session" loading="eager" onLoad={() => setReady(true)} />}
  </div>;
}

function Application({ open, close }: { open: boolean; close: () => void }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>("FR");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("locked");
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => { document.body.classList.remove("locked"); window.removeEventListener("keydown", onKey); };
  }, [open, close]);

  const parsedPhone = parsePhoneNumberFromString(data.phone, phoneCountry);
  const phoneValid = Boolean(parsedPhone?.isValid());
  const emailValid = isValidEmail(data.email);
  const contactValid = data.firstName.trim().length > 1 && data.lastName.trim().length > 1 && emailValid && phoneValid;
  const valid = [true, Boolean(data.challenge), Boolean(data.importance), contactValid, Boolean(data.budget)][step];
  const cannotInvest = data.budget === budgets[4];
  const showBooking = complete && !cannotInvest && !declined;

  function choose(field: "challenge" | "importance", value: string, nextStep: number) {
    setData(current => ({ ...current, [field]: value }));
    window.setTimeout(() => setStep(nextStep), reduce ? 0 : 180);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (step < 4) return setStep(step + 1);
    setSubmitting(true); setError("");
    try {
      const response = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, phone: parsedPhone?.number || data.phone }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to send your application.");
      setComplete(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to send your application."); }
    finally { setSubmitting(false); }
  }

  function resetAndClose() { close(); setTimeout(() => { setStep(0); setData(initialForm); setComplete(false); setDeclined(false); setPhoneCountry("FR"); setError(""); }, 250); }

  return <AnimatePresence initial={false}>
    <motion.div className="modal" data-open={open} aria-hidden={!open} inert={!open} initial={false} animate={{ opacity: open ? 1 : 0 }}>
      <motion.div className="modal-card" role="dialog" aria-modal={open} aria-label="Coaching application"
        initial={false} animate={{ y: open ? 0 : 18 }} transition={{ duration: reduce ? 0 : .26 }}>
        <header className="modal-top"><button className="wordmark wordmark-button" type="button" onClick={resetAndClose}>DON <i>RAMITH</i></button><button className="close" onClick={resetAndClose} aria-label="Close application">×</button></header>
        {declined ? <div className="complete no-finances"><div className="complete-mark">✓</div><h2>Thank you for coming by!</h2><p>I’m really glad you visited. Make full use of my free content, keep leveling up, and I’ll be here whenever the time is right for you.</p><div className="complete-actions"><a className="primary" href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">Follow on Instagram <Arrow /></a><a className="secondary" href="https://youtube.com/@donramith?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe on YouTube <Arrow /></a><button type="button" onClick={resetAndClose}>Back to the website</button></div></div> : !complete ? <form className="form" onSubmit={submit}>
          <div className="progress"><span>{String(step + 1).padStart(2, "0")} / 05</span><div><i style={{ width: `${(step + 1) * 20}%` }} /></div><span>~2 MIN</span></div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div className="question" key={step} initial={reduce ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .22 }}>
              {step === 0 && <><p className="eyebrow">BEFORE WE BEGIN</p><h2>Are you willing to answer an additional 4 questions to find the best solution for your dating struggles?</h2><div className="choices consent-choices"><button type="button" onClick={() => setStep(1)}><span>Yes</span><b>↗</b></button><button type="button" onClick={() => setDeclined(true)}><span>No</span><b>×</b></button></div></>}
              {step === 1 && <><p className="eyebrow">YOUR STARTING POINT</p><h2>What&apos;s the #1 thing holding you back with women right now?</h2><div className="choices">{challenges.map(value => <button type="button" className={data.challenge === value ? "selected" : ""} onClick={() => choose("challenge", value, 2)} key={value}><span>{value}</span><b>{data.challenge === value ? "✓" : "↗"}</b></button>)}</div></>}
              {step === 2 && <><p className="eyebrow">YOUR PRIORITY</p><h2>How important is it for you to change this now?</h2><div className="choices">{importanceLevels.map(value => <button type="button" className={data.importance === value ? "selected" : ""} onClick={() => choose("importance", value, 3)} key={value}><span>{value}</span><b>{data.importance === value ? "✓" : "↗"}</b></button>)}</div></>}
              {step === 3 && <><p className="eyebrow">STAY IN TOUCH</p><h2>Where can we reach you?</h2><p className="question-intro"><em>(Note: This data is not shared with 3rd parties)</em></p><div className="contact-grid"><label>First Name<input autoComplete="given-name" value={data.firstName} onChange={e => setData({ ...data, firstName: e.target.value })} placeholder="First Name" /></label><label>Last Name<input autoComplete="family-name" value={data.lastName} onChange={e => setData({ ...data, lastName: e.target.value })} placeholder="Last Name" /></label><label className="email-field-label">Email Address<input className={data.email ? emailValid ? "valid" : "invalid" : ""} type="email" autoComplete="email" aria-invalid={data.email ? !emailValid : undefined} value={data.email} onChange={e => setData({ ...data, email: e.target.value })} placeholder="Email Address" />{data.email && <small className={`validation-status ${emailValid ? "valid" : "invalid"}`}>{emailValid ? "Valid email address" : "Enter a valid email address"}</small>}</label><label className="phone-field-label">Phone Number / WhatsApp<div className={`phone-input-shell${data.phone ? phoneValid ? " valid" : " invalid" : ""}`}><select aria-label="Country calling code" value={phoneCountry} onChange={e => { setPhoneCountry(e.target.value as CountryCode); setData({ ...data, phone: "" }); }}>{countries.map(country => <option value={country.code} key={country.code}>{country.name} +{country.callingCode}</option>)}</select><input type="tel" inputMode="tel" autoComplete="tel-national" aria-invalid={data.phone ? !phoneValid : undefined} value={data.phone} onChange={e => setData({ ...data, phone: new AsYouType(phoneCountry).input(e.target.value) })} placeholder="Phone Number / WhatsApp" /></div>{data.phone && <small className={`validation-status ${phoneValid ? "valid" : "invalid"}`}>{phoneValid ? "Valid phone number" : "Enter a valid phone number"}</small>}</label><label className="wide">Instagram Handle (@)<input autoComplete="off" value={data.instagram} onChange={e => setData({ ...data, instagram: e.target.value })} placeholder="Instagram Handle (@)" /></label></div></>}
              {step === 4 && <><p className="eyebrow">YOUR INVESTMENT</p><h2>How willing are you to invest in yourself to improve this part of your life?</h2><p className="question-intro"><em>(This helps us match you with the right level of support. There&apos;s no wrong answer.)</em></p><div className="choices budget-choices">{budgets.map(value => <button type="button" className={data.budget === value ? "selected" : ""} onClick={() => setData({ ...data, budget: value })} key={value}><span>{value}</span><b>{data.budget === value ? "✓" : "↗"}</b></button>)}</div></>}
            </motion.div>
          </AnimatePresence>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">{step > 0 && <button type="button" className="back" onClick={() => setStep(step - 1)}>← Back</button>}{step > 0 && <button className="next" disabled={!valid || submitting}>{submitting ? "Sending…" : step === 4 ? cannotInvest ? "Continue" : "See available times" : "Continue"}<Arrow /></button>}</div>
        </form> : cannotInvest ? <div className="complete no-finances"><div className="complete-mark">✓</div><h2>Thank you for coming by!</h2><p>I’m really glad you visited. Make full use of my free content, keep leveling up, and I’ll be here whenever the time is right for you.</p><div className="complete-actions"><a className="primary" href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">Follow on Instagram <Arrow /></a><a className="secondary" href="https://youtube.com/@donramith?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe on YouTube <Arrow /></a><button type="button" onClick={resetAndClose}>Back to the website</button></div></div> : null}
        {/* Mount once on page arrival; opening, steps and closing preserve the live calendar. */}
        <div className={`booking${showBooking ? "" : " booking-preloading"}`} aria-hidden={!showBooking} inert={!showBooking}>
          <div className="booking-copy">
            <div className="complete-mark">✓</div>
            <p className="eyebrow">ONE LAST STEP</p>
            <h2>Book Your 1-on-1 Strategy Session</h2>
            <p>Choose a time below to finish booking your call.</p>
          </div>
          <a className="calendar-fallback" href={calendarUrl} target="_blank" rel="noreferrer">Open calendar in a new tab <Arrow /></a>
          <BookingCalendar />
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>;
}

export function LandingPage() {
  const [apply, setApply] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const testimonialTrack = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const reveal = reduce ? {} : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .2 }, transition: { duration: .55 } };
  function slideTestimonials(direction: -1 | 1) {
    testimonialTrack.current?.scrollBy({ left: direction * Math.min(testimonialTrack.current.clientWidth * .82, 430), behavior: reduce ? "auto" : "smooth" });
  }
  function pauseOtherTestimonials(current: HTMLVideoElement) {
    testimonialTrack.current?.querySelectorAll("video").forEach(video => { if (video !== current) video.pause(); });
  }
  return <main>
    <ScrollProgress />
    <nav><a className="wordmark" href="#top">DON <i>RAMITH</i></a><div className="nav-links"><a href="#method">The method</a><a href="#testimonials">Testimonials</a><a href="#faq">FAQ</a><button onClick={() => setApply(true)}>Apply now <Arrow /></button></div></nav>
    <section className="hero" id="top">
      <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <h1>Confident at work.<br/>Frozen around<br/><em>women?</em></h1>
        <p className="lede">Skill beats looks. I help successful men build the confidence and charisma to walk up to any woman they like, and choose from abundance. One on one, online or in person in Bali.</p>
        <div className="hero-actions"><button className="primary" onClick={() => setApply(true)}>Apply for coaching <Arrow /></button></div>
      </motion.div>
    </section>

    <section className="marquee" aria-label="Don Ramith principles">
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map(group => <div className="marquee-group" key={group}>
          {[0, 1, 2, 3, 4, 5].map(copy => <div className="marquee-content" key={copy}><span>SKILL BEATS LOOKS</span><i>•</i><span>CHOOSE FROM ABUNDANCE</span><i>•</i><span>CONFIDENCE</span><i>•</i><span>CHARISMA</span><i>•</i></div>)}
        </div>)}
      </div>
    </section>

    <section className="content testimonials" id="testimonials"><motion.div className="content-head" {...reveal}><p className="section-index">CLIENT STORIES</p><h2>Men who were<br/><em>where you are.</em></h2></motion.div>
      <div className="testimonial-toolbar"><p>Real clients, in their own words. Swipe or use the arrows.</p><div className="testimonial-controls"><button type="button" onClick={() => slideTestimonials(-1)} aria-label="Previous testimonial">←</button><button type="button" onClick={() => slideTestimonials(1)} aria-label="Next testimonial">→</button></div></div>
      <div className="testimonial-track" ref={testimonialTrack}>{testimonials.map((file, index) => <article className="testimonial-video" key={file}>
        {/* Captions can be added once transcripts are available. */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video controls playsInline preload="metadata" onPlay={event => pauseOtherTestimonials(event.currentTarget)}><source src={`/testimonials/${file}`} type="video/mp4" />Your browser does not support HTML video.</video>
        <div><span>CLIENT STORY</span><b>{String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</b></div>
      </article>)}</div>
    </section>

    <section className="outcomes" aria-labelledby="pain-title">
      <motion.div className="outcomes-head" {...reveal}>
        <h2 id="pain-title">Sound familiar?</h2>
        <p>If you nod at more than one of these, you’re exactly who I work with.</p>
      </motion.div>
      <div className="outcomes-grid">{painPoints.map(({ Icon, title, description }, index) =>
        <motion.article key={title} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .48, delay: index % 3 * .08 }}>
          <span className="outcome-icon" aria-hidden="true"><Icon /></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </motion.article>
      )}</div>
    </section>

    <motion.section className="my-story" id="story" {...reveal}>
      <div className="my-story-image"><Image src="/hero-don-beach-walk.webp" alt="Ramith walking and talking on the beach" fill sizes="(max-width: 800px) 100vw, 54vw" /></div>
      <div className="my-story-copy">
        <p className="section-index">MY STORY</p>
        <h2>Hi, I’m <em>Ramith.</em></h2>
        <p>I’m brown. I’m not the tallest guy in the room. And I started from zero. I played tennis at a high level, and between training and online school there was no time for a social life. At 19 my tennis dream ended, and I realised I had no idea how to talk to women.</p>
        <p>So I made it my new sport. I went out and talked to strangers and to women I found attractive. I got rejected, went home, worked out what went wrong, and went again. Step by step, I became one of the best in my city.</p>
        <p>That’s when it clicked. <strong>Skill beats looks.</strong> Confidence and charisma aren’t something you’re born with. They’re skills. And skills can be trained.</p>
        <p>I’ve coached men since 2019 with the exact method I used on myself. Today I live in Bali and coach men online and in person.</p>
        <button className="primary" onClick={() => setApply(true)}>Apply for coaching <Arrow /></button>
      </div>
    </motion.section>

    <section className="how-section" id="method">
      <motion.div className="how-head" {...reveal}><h2>The Charisma Ladder</h2><p>My method. One challenge a week, built for exactly where you are, until you’re choosing from abundance.</p></motion.div>
      <div className="how-timeline">{howItWorks.map(({ title, description }, index) => <motion.article className={`how-step ${index % 2 ? "how-step-right" : "how-step-left"}`} key={title} initial={reduce ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .48 }}>
        <div className="how-card"><h3>{title}</h3><p>{description}</p></div><span className="how-number" aria-hidden="true">{index + 1}</span>
      </motion.article>)}</div>
    </section>

    <motion.section className="transformation" {...reveal}>
      <div className="transformation-head"><h2>Where the ladder takes you</h2><p>What changes when you commit.</p></div>
      <div className="comparison" role="table" aria-label="Before and after coaching">
        <div className="comparison-label before-label" role="columnheader">BEFORE</div>
        <div className="comparison-label after-label" role="columnheader">AFTER</div>
        {[
          ["Freezing when you see her", "Walking up and saying hi"],
          ["Running out of things to say", "Knowing what to say, when and why"],
          ["Small talk and the friend zone", "Conversations with real attraction"],
          ["Dating by luck", "Choosing from abundance"],
          ["Thinking looks decide everything", "Knowing skill beats looks"],
        ].map(([before, after]) => <div className="comparison-row" role="row" key={before}>
          <div className="before-item" role="cell"><b aria-hidden="true">×</b><span>{before}</span></div>
          <div className="after-item" role="cell"><b aria-hidden="true">✓</b><span>{after}</span></div>
        </div>)}
      </div>
    </motion.section>

    <section className="outcomes" aria-labelledby="ways-title" id="coaching">
      <motion.div className="outcomes-head" {...reveal}>
        <h2 id="ways-title">Two ways to work with me</h2>
        <p>Same method, online or in person. We pick the right one together on your call.</p>
      </motion.div>
      <div className="outcomes-grid">{ways.map(({ Icon, title, description }, index) =>
        <motion.article key={title} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .48, delay: index % 3 * .08 }}>
          <span className="outcome-icon" aria-hidden="true"><Icon /></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </motion.article>
      )}</div>
    </section>

    <section className="fit-section" aria-label="Who coaching is and is not for">
      <div className="fit-comparison">
        <div className="fit-panel fit-panel-positive">
          <header className="fit-head fit-head-positive"><h2>This is for you if…</h2><p>You’ll see yourself in more than one of these.</p></header>
          {fitItems.map((item, index) => <motion.div className="fit-cell fit-cell-positive" key={item} initial={reduce ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} transition={{ duration: .34, delay: index * .045 }}><CheckCircle2 aria-hidden="true"/><span>{item}</span></motion.div>)}
        </div>
        <div className="fit-panel fit-panel-negative">
          <header className="fit-head fit-head-negative"><h2>This is not for you if…</h2><p>I only work with men who are ready to act.</p></header>
          {notFitItems.map((item, index) => <motion.div className="fit-cell fit-cell-negative" key={item} initial={reduce ? false : { opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} transition={{ duration: .34, delay: index * .045 }}><XCircle aria-hidden="true"/><span>{item}</span></motion.div>)}
        </div>
      </div>
    </section>

    <section className="faq" id="faq"><motion.div className="faq-head" {...reveal}><p className="section-index">FAQ</p><h2>Frequently asked<br/><em>questions.</em></h2></motion.div><div className="faq-list">{[
      ["Who is this for?","Men who are successful at work, but freeze, go quiet or play it safe around women they like. If you’re ready to take on a real challenge every week and invest in yourself, it’s for you."],
      ["I’m not tall, not white, not the best looking. Will this work for me?","Yes. That’s exactly why I do this. I’m brown, I’m not the tallest, and I started from zero.\n\nWomen respond to how you make them feel. Your confidence, your presence, the way you lead a conversation. Those are skills. Skills can be learned. Skill beats looks."],
      ["I don’t live in Bali. Does online coaching work?","Yes. On the Charisma Ladder you do your challenges where you live, in your own city, and we break them down together on our weekly call. Between calls you can message me on WhatsApp."],
      ["How long is the coaching?","Online coaching runs 3 months, with a call every week. In Bali it’s 3 days in person, and you leave with a plan for the next 8 to 12 weeks.\n\nReal change takes repetition. The goal isn’t a quick confidence boost. It’s something that lasts and becomes part of who you are."],
      ["What does it cost?","It depends on the format that fits you, and payment plans are available. Apply, and on the call we’ll look at where you are and which option makes sense. No pressure."],
      ["What happens after I apply?","You answer a few short questions, then book a call with me. On the call we map out what’s holding you back and how I’d fix it. If we’re a good fit, I’ll show you how we can work together. If not, I’ll tell you straight."],
      ["Is this about pickup lines?","No. No scripts, no tricks. You learn to be confident and charismatic as yourself, and that carries over into work, friendships and every room you walk into."],
    ].map(([question,answer],i)=><motion.div className={`faq-item${openFaq === i ? " open" : ""}`} key={question} {...reveal} transition={{ duration:.4, delay:i*.05 }}><button className="faq-question" type="button" aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{question}</span><b aria-hidden="true">+</b></button><div className="faq-answer-shell"><button id={`faq-answer-${i}`} className="faq-answer" type="button" tabIndex={openFaq === i ? 0 : -1} onClick={() => setOpenFaq(null)}><span>{answer.split("\n\n").map((paragraph, index) => <Fragment key={paragraph}>{index > 0 && <><br/><br/></>}{paragraph}</Fragment>)}</span></button></div></motion.div>)}</div></section>

    <section className="final-cta"><motion.div {...reveal}><h2>A few months<br/><em>from now...</em></h2><p className="final-cta-copy">You’ll either still be thinking “I should have gone”, or you’ll be the guy who goes.</p><p className="final-cta-note">I only take on a few new clients each month.</p><button className="primary" onClick={() => setApply(true)}>Apply for coaching <Arrow /></button></motion.div></section>
    <footer><a className="wordmark" href="#top">DON <i>RAMITH</i></a><p>SKILL BEATS LOOKS · CHOOSE FROM ABUNDANCE</p><div role="navigation" aria-label="Social links"><a href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">Instagram</a><a href="https://youtube.com/@donramith?sub_confirmation=1" target="_blank" rel="noreferrer">YouTube</a><span>© 2026</span></div></footer>
    <Application open={apply} close={() => setApply(false)} />
  </main>;
}
