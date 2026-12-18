"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { AsYouType, CountryCode, getCountries, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js";
import { BookOpen, Briefcase, CheckCircle2, Crown, Dices, Eye, Laptop, Layers, MessageSquare, UserRound, UsersRound, XCircle } from "lucide-react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Image from "next/image";
import Script from "next/script";
import { FormEvent, Fragment, useEffect, useRef, useState } from "react";
import { GuideMenu } from "./guide-menu";

const outcomes = [
  { title: "More options and dates", text: "Build an abundant dating life with more options, opportunities and dates with women I'm attracted to." },
  { title: "Confidence and attraction", text: "Become confident and charismatic around women, express my interest naturally, and create genuine attraction, chemistry and deeper connections." },
  { title: "The right relationship", text: "Find an amazing woman and build the meaningful relationship I've always wanted." },
];
const challenges = [
  { title: "Approaching", text: "I struggle to approach women and make the first move." },
  { title: "Fear of rejection", text: "I fear rejection and often hesitate or struggle to handle it." },
  { title: "Stuck in the friend zone", text: "I struggle to flirt, create attraction and move beyond friendly conversations." },
  { title: "Running out of things to say", text: "I often don't know what to say or run out of things to talk about." },
  { title: "Overthinking", text: "I lack confidence and tend to overthink my interactions with women." },
];
const attempts = [
  "Dating apps and online dating.",
  "Watching videos or following dating advice online.",
  "Reading books or taking courses.",
  "Approaching women and practising in real life.",
  "Working with a dating coach.",
  "Nothing specific yet.",
];
const importanceLevels = [
  { title: "Extremely important.", text: "I'm ready to make a change." },
  { title: "Very important.", text: "I don't want things to stay the same." },
  { title: "Somewhat important.", text: "I'm exploring my options." },
];
const labelOf = (option: { title: string; text: string }) => option.title.endsWith(".") ? `${option.title} ${option.text}` : `${option.title}: ${option.text}`;
const notReady = labelOf(importanceLevels[2]);
const readinessLevels = ["Immediately. I'm ready to get started.", "Within the next 2 weeks.", "Within the next 30 days.", "More than 30 days from now."];
const investments = [
  { value: "Yes", title: "Yes", text: "I'm committed to becoming the man I want to be and creating the dating life I deserve." },
  { value: "Maybe (payment plan or lighter start)", title: "Maybe", text: "I don't have $3,000 upfront, so I'd need a payment plan or a lighter starting option, but I am serious about investing in myself." },
  { value: "No", title: "No", text: "I am not in a financial position to invest right now." },
];
type ApplicationData = { firstName: string; lastName: string; email: string; phone: string; instagram: string; city: string; country: string; occupation: string; outcome: string; challenge: string; tried: string[]; importance: string; readiness: string; investment: string };
const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL || "https://calendly.com/don-ramith7/30min";
const calendarEmbedUrl = new URL(calendarUrl);
const usesCalendly = ["calendly.com", "www.calendly.com"].includes(calendarEmbedUrl.hostname);
if (usesCalendly) calendarEmbedUrl.searchParams.set("hide_event_type_details", "1");
type CalendlyPrefill = { name: string; firstName: string; lastName: string; email: string };
type CalendlyWindow = Window & { Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement; prefill?: CalendlyPrefill }) => void } };

const initialForm: ApplicationData = { firstName: "", lastName: "", email: "", phone: "", instagram: "", city: "", country: "", occupation: "", outcome: "", challenge: "", tried: [], importance: "", readiness: "", investment: "" };
const testimonials = ["1.mp4", "6.mp4", "2.mp4", "diego.mp4", "3.mp4", "5.mp4"];
const painPoints = [
  { Icon: Eye, title: "You see her. You don’t approach.", description: "Your pulse rises, you find a reason to wait, and the moment passes. Then she stays on your mind for the rest of the day." },
  { Icon: Briefcase, title: "Confident at work. Not with her.", description: "You lead meetings and make high stakes decisions. Yet around a woman you’re drawn to, you go quiet and doubt every word." },
  { Icon: MessageSquare, title: "Conversations that go nowhere", description: "When you do talk, it stays polite and safe. Small talk, then nothing. Or straight into the friend zone." },
  { Icon: BookOpen, title: "You know the theory", description: "You’ve watched the videos and read the books. You know what to do. You just don’t do it when it counts." },
  { Icon: Dices, title: "Luck, not choice", description: "Every woman you’ve dated came your way by chance. Through school, university, work or your circle of friends. You’ve never truly chosen." },
  { Icon: UserRound, title: "You believe you’re “not the type”", description: "Not tall enough. Not handsome enough. The wrong background. You believe looks decide. They don’t." },
];
const ways = [
  { Icon: Laptop, badge: "THE CORE PROGRAM", title: "Online mentorship", description: "Three months of weekly one-on-one calls on The Charisma Ladder. A new challenge every week, direct access to me between calls, and my core trainings. Wherever you live." },
  { Icon: Layers, badge: "THE FASTEST TRACK", title: "The combination", description: "3 intensive days in the field together, plus three months of online mentorship. In person, you break through fast. Online, the change becomes permanent and truly yours." },
  { Icon: UsersRound, badge: "IN PERSON", title: "3 intensive days", description: "Three intensive days in the field, out in the real world, side by side. Feedback after every interaction, and a clear plan for the weeks ahead." },
];
const fitItems = [
  "You’re successful at work, but go quiet around women you’re drawn to",
  "You see a woman you like and talk yourself out of it",
  "You know the theory, but rarely put it into action",
  "You feel you’re “not the type”, whether it’s your height, your looks or your background",
  "You want real confidence and real choice in your love life, built through real experience",
];
const notFitItems = [
  "You’re looking for clever lines, dating profile tips or quick tricks",
  "You want results without doing the challenges",
  "You can’t commit to going out at least three times a week",
  "You expect confidence without some discomfort",
  "You’re not ready to invest in yourself right now",
];
const howItWorks = [
  { title: "Go", description: "Each week you get one challenge, designed for exactly where you are. Opening, knowing what to say, leading, making it flirty or building attraction. You take it into your real life." },
  { title: "Break it down", description: "We review what happened together, in detail. What worked, what didn’t, and why. Every mistake becomes a lesson you never have to learn twice." },
  { title: "Level up", description: "Your next challenge is one step higher. Each skill builds on the last, week after week, until it becomes second nature." },
  { title: "Choose from abundance", description: "Women are no longer the problem. You choose the woman you want and the relationship you want, and you never settle for less than you deserve." },
];
const ladderSkills = ["Approaching with confidence", "Knowing what to say", "Keeping the conversation flowing", "Making it flirty", "Leading the interaction", "Building attraction and tension", "Body language and presence", "Getting her number", "Texting that leads to dates", "And more"];
const transformRows = [
  ["Waiting for luck", "Creating your own options"],
  ["Freezing when you see her", "Approaching with calm confidence"],
  ["Running out of things to say", "Leading the conversation with ease"],
  ["Stuck in the friend zone", "Creating real attraction"],
  ["Settling for whoever is available", "Choosing the woman you actually want"],
  ["Staying in the wrong relationship", "Never settling for less than you deserve"],
];
const faqs = [
  ["Will this work if I’m not tall, not white or not conventionally good looking?","Yes. I’m a brown man who grew up as a minority in the West, I’m not the tallest guy in the room, and I started from zero.\n\nAttraction comes from how you make her feel: your confidence, your presence, the way you lead. Those are skills, and skills can be learned. Skill beats looks."],
  ["How is this different from YouTube, books or courses?","Free advice is everywhere, but it’s scattered, generic and often contradictory. What I teach is specialised. Years of practice, research and study, from books, mentors and my own trial and error, compiled into my own framework for every interaction with a woman. You get answers built for your exact situation, not general tips.\n\nThen comes what no book or video can give you: the right challenge at the right time, and a precise breakdown of what happened, week after week. Deep knowledge plus personal feedback. That’s what fast tracks your results."],
  ["How much time do I need to commit?","At least three times a week, around 30 minutes each time, plus one call with me every week.\n\nReal progress needs real practice, and consistency is what keeps it steady. It’s designed to fit around a demanding career: evenings, weekends and places you already go."],
  ["I’ve tried a course or a coach before. Why would this be different?","Most programs give you information, but very little personal support. Here everything is built around you. Every challenge is designed for where you are, and every week we look at what actually happened and adjust. You have personal guidance the whole way, so you’re never guessing what to do next."],
  ["Does online mentorship work as well as in person?","Yes. You complete the challenges in your own city, and we break them down together on our weekly call. Between calls you have direct access to me."],
  ["I’m introverted, or I’m older. Is it too late for me?","No. Introverts often become excellent conversationalists once the fear is gone, and age brings the calm and direction women value. The Charisma Ladder starts exactly where you are, at your pace."],
  ["Is this about pickup lines or becoming a player?","No. No scripts, no tricks, no manipulation. You learn to be confident and charismatic as yourself. Whether you want a relationship or simply more options, the choice becomes yours."],
  ["Is my coaching confidential?","Yes. Everything you share is treated with strict confidentiality. Your personal details, our conversations and your progress are never shared with anyone. I never feature a client’s name, image or story without his explicit consent."],
  ["What happens after I apply?","You answer a few short questions, then book a call with me. We look at what’s holding you back and how I’d approach it. If we’re a good fit, I’ll show you how we can work together. If not, I’ll tell you honestly."],
];
const ease = [0.22, 1, 0.36, 1] as const;
const frameworkSteps = ["Open", "Hook", "Frame", "Qualify", "Close"];
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const countries = getCountries().map(code => ({ code, name: regionNames.of(code) || code, callingCode: getCountryCallingCode(code) })).sort((a, b) => a.name.localeCompare(b.name));
const isValidEmail = (value: string) => {
  const email = value.trim();
  const [local, domain, ...extra] = email.split("@");
  return email.length <= 254 && !extra.length && Boolean(local && domain) && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..") && /^[^\s@]+\.[^\s@]{2,}$/.test(domain);
};

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

function useIsTouch() {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setTouch(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return touch;
}

function ScrollProgress() {
  const touch = useIsTouch();
  const progress = useMotionValue(0);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      progress.set(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [progress]);
  const smooth = useSpring(progress, { stiffness: 150, damping: 28, mass: .25 });

  return <motion.div className="scroll-progress" style={{ scaleX: touch ? progress : smooth }} aria-hidden="true" />;
}

function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ lerp: .08, anchors: true, wheelMultiplier: .9 });
    let frame = 0;
    const loop = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(loop); };
    frame = requestAnimationFrame(loop);
    const watch = new MutationObserver(() => document.body.classList.contains("locked") ? lenis.stop() : lenis.start());
    watch.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => { cancelAnimationFrame(frame); watch.disconnect(); lenis.destroy(); };
  }, [reduce]);
  return null;
}

function TitleRule() {
  const reduce = useReducedMotion();
  return <motion.span className="title-rule" aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false, amount: 1 }} transition={{ duration: 1, ease, delay: .25 }} />;
}

function Ladder() {
  const reduce = useReducedMotion();
  const timeline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 75%", "end 55%"] });
  const smoothY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: .3 });
  const touch = useIsTouch();
  const scaleY = touch ? scrollYProgress : smoothY;
  const view = { once: false, margin: "0px 0px -28% 0px" };
  return <div className="how-timeline" ref={timeline}>
    <motion.span className="ladder-progress" style={{ scaleY: reduce ? 1 : scaleY }} aria-hidden="true" />
    {howItWorks.map(({ title, description }, index) => {
      const top = index === howItWorks.length - 1;
      const side = index % 2 ? 1 : -1;
      return <motion.article className={`how-step ${index % 2 ? "how-step-right" : "how-step-left"}${top ? " how-step-top" : ""}`} key={title}
        initial={reduce ? false : { opacity: 0, x: side * 48 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: .95, ease }}>
        <div className="how-card"><p className="how-kicker">{top ? "THE TOP OF THE LADDER" : `STEP ${index + 1}`}</p><h3>{title}</h3><p>{description}</p></div>
        <motion.span className="how-number" aria-hidden="true" initial={reduce ? false : { scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={view} transition={{ type: "spring", stiffness: 260, damping: 18, delay: .2 }}>{top ? <Crown /> : index + 1}</motion.span>
      </motion.article>;
    })}
  </div>;
}

function BookingCalendar({ prefill }: { prefill?: CalendlyPrefill }) {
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
    const extra = prefill ? Object.entries({ name: prefill.name, first_name: prefill.firstName, last_name: prefill.lastName, email: prefill.email }).map(([key, value]) => `&${key}=${encodeURIComponent(value)}`).join("") : "";
    calendly.initInlineWidget({ url: calendarEmbedUrl.toString() + extra, parentElement, prefill });
    const frame = parentElement.querySelector("iframe");
    if (frame) { frame.title = "Book your strategy session"; frame.loading = "eager"; }
  }

  useEffect(() => {
    const parentElement = container.current;
    if (!prefill || !parentElement || !(window as CalendlyWindow).Calendly) return;
    parentElement.innerHTML = "";
    setReady(false);
    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.name, prefill?.email]);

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

function Application({ open, started, close }: { open: boolean; started: boolean; close: () => void }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [notYet, setNotYet] = useState(false);
  const [booked, setBooked] = useState(false);
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>("FR");
  const [cities, setCities] = useState<string[]>([]);
  const cityQuery = data.city.trim().toLowerCase();
  const citySuggestions = cityQuery ? cities.filter(city => city.toLowerCase().startsWith(cityQuery)).concat(cities.filter(city => !city.toLowerCase().startsWith(cityQuery) && city.toLowerCase().includes(cityQuery))).slice(0, 40) : cities.slice(0, 40);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("locked");
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { sendPartial.current(); close(); } };
    window.addEventListener("keydown", onKey);
    return () => { document.body.classList.remove("locked"); window.removeEventListener("keydown", onKey); };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const modal = document.querySelector<HTMLElement>(".modal");
    const behind = modal ? [...document.querySelectorAll<HTMLElement>("main > *")].filter(element => !element.contains(modal) && !element.inert) : [];
    behind.forEach(element => { element.inert = true; });
    window.setTimeout(() => document.querySelector<HTMLElement>(".modal-card")?.focus({ preventScroll: true }), 30);
    return () => { behind.forEach(element => { element.inert = false; }); opener?.focus({ preventScroll: true }); };
  }, [open]);

  useEffect(() => {
    if (!usesCalendly) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin === calendarEmbedUrl.origin && event.data?.event === "calendly.event_scheduled") setBooked(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const parsedPhone = parsePhoneNumberFromString(data.phone, phoneCountry);
  const latest = useRef({ data, phone: "" });
  latest.current = { data, phone: parsedPhone?.number || data.phone };
  const contactGiven = useRef(false);
  const emailSent = useRef(false);
  const sendPartial = useRef(() => {});
  sendPartial.current = () => {
    if (!contactGiven.current || emailSent.current) return;
    emailSent.current = true;
    const { data: answers, phone } = latest.current;
    const payload = JSON.stringify({ ...answers, tried: answers.tried.join(", "), phone, status: "NOT FINISHED" });
    const queued = typeof navigator !== "undefined" && navigator.sendBeacon?.("/api/apply", new Blob([payload], { type: "application/json" }));
    if (!queued) fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload, keepalive: true }).catch(() => {});
  };
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === "hidden") sendPartial.current(); };
    const onLeave = () => sendPartial.current();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onLeave);
    return () => { document.removeEventListener("visibilitychange", onHide); window.removeEventListener("pagehide", onLeave); };
  }, []);
  const phoneValid = Boolean(parsedPhone?.isValid());
  const emailValid = isValidEmail(data.email);
  const contactValid = data.firstName.trim().length > 1 && data.lastName.trim().length > 1 && emailValid && phoneValid && data.country !== "" && data.city.trim().length > 1 && data.occupation.trim().length > 1;
  const valid = [true, Boolean(data.outcome), Boolean(data.challenge), contactValid, data.tried.length > 0, Boolean(data.importance), Boolean(data.readiness), Boolean(data.investment)][step];
  const disqualified = data.importance === notReady || data.investment === "No";
  const showBooking = complete && !notYet && !declined && !booked;
  const fullName = `${data.firstName.trim()} ${data.lastName.trim()}`.trim();
  const prefill = complete && !notYet && fullName && data.email.trim() ? { name: fullName, firstName: data.firstName.trim(), lastName: data.lastName.trim(), email: data.email.trim() } : undefined;
  const calendarLink = (() => { if (!prefill) return calendarUrl; return `${calendarUrl}${calendarUrl.includes("?") ? "&" : "?"}name=${encodeURIComponent(prefill.name)}&email=${encodeURIComponent(prefill.email)}`; })();

  function choose(field: "outcome" | "challenge" | "importance" | "readiness", value: string, nextStep: number) {
    setData(current => ({ ...current, [field]: value }));
    if (field === "importance" && value === notReady) { window.setTimeout(() => finish({ ...data, importance: value }), reduce ? 0 : 180); return; }
    window.setTimeout(() => setStep(nextStep), reduce ? 0 : 180);
  }

  function pickCountry(name: string) {
    const code = countries.find(country => country.name === name)?.code;
    setData(current => ({ ...current, country: name, city: "", phone: current.phone }));
    setCities([]);
    if (code && !data.phone) setPhoneCountry(code);
    if (code) fetch(`/cities/${code}.json`).then(response => response.ok ? response.json() : []).then((list: string[]) => setCities(list)).catch(() => setCities([]));
  }

  function toggleTried(value: string) {
    setData(current => {
      const none = attempts[attempts.length - 1];
      if (value === none) return { ...current, tried: current.tried.includes(none) ? [] : [none] };
      const tried = current.tried.filter(item => item !== none);
      return { ...current, tried: tried.includes(value) ? tried.filter(item => item !== value) : [...tried, value] };
    });
  }

  async function finish(answers: ApplicationData) {
    const stop = answers.importance === notReady || answers.investment === "No";
    setSubmitting(true); setError(""); emailSent.current = true;
    try {
      const response = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...answers, tried: answers.tried.join(", "), phone: parsedPhone?.number || answers.phone, status: stop ? "NOT YET" : "QUALIFIED" }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to send your application.");
      setNotYet(stop); setComplete(true);
    } catch (cause) { emailSent.current = false; setError(cause instanceof Error ? cause.message : "Unable to send your application."); }
    finally { setSubmitting(false); }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (step === 3) contactGiven.current = true;
    if (step < 7) return setStep(step + 1);
    finish(data);
  }

  function resetAndClose() { sendPartial.current(); close(); setTimeout(() => { contactGiven.current = false; emailSent.current = false; setStep(0); setData(initialForm); setComplete(false); setDeclined(false); setNotYet(false); setBooked(false); setPhoneCountry("FR"); setError(""); }, 250); }

  return <AnimatePresence initial={false}>
    <motion.div className="modal" data-lenis-prevent data-open={open} aria-hidden={!open} inert={!open} initial={false} animate={{ opacity: open ? 1 : 0 }}>
      <motion.div className="modal-card" role="dialog" aria-modal={open} aria-label="Book your call" tabIndex={-1}
        initial={false} animate={{ y: open ? 0 : 18 }} transition={{ duration: reduce ? 0 : .26 }}>
        <header className="modal-top"><button className="wordmark wordmark-button" type="button" onClick={resetAndClose}>DON <i>RAMITH</i></button><button className="close" onClick={resetAndClose} aria-label="Close application">×</button></header>
        {declined || (complete && notYet) ? <div className="complete no-finances"><div className="complete-mark">✓</div><h2>Thank you for coming by!</h2><p>I’m really glad you visited. Make full use of my free content, keep leveling up, and I’ll be here whenever the time is right for you.</p><div className="complete-actions"><a className="primary" href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">Follow on Instagram <Arrow /></a><a className="secondary" href="https://youtube.com/@donramith?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe on YouTube <Arrow /></a><button type="button" onClick={resetAndClose}>Back to the website</button></div></div> : booked ? <div className="complete booked"><div className="complete-mark">✓</div><h2>You’re booked!</h2><p className="booked-lead"><strong>Congratulations on taking the first step towards creating the dating life you want.</strong></p><div className="booked-email"><p className="booked-email-title">📩 Check your email now.</p><p>Your calendar invite is on its way. Can’t find it? Look in your <strong>spam</strong> or <strong>promotions</strong> folder.</p></div><p>Most men keep putting it off. You’ve decided to take action. That’s something to be proud of.</p><p>I’m looking forward to speaking with you and mapping out how we’ll make your goals a reality.</p><p className="booked-help">Didn’t receive your invite? Message me on Instagram <a href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer"><strong>@donramith</strong></a>.</p><div className="complete-actions"><button type="button" onClick={resetAndClose}>Back to the website</button></div></div> : !complete ? <form className="form" onSubmit={submit}>
          <div className="progress"><span>{step === 0 ? "START" : `${String(step).padStart(2, "0")} / 07`}</span><div><i style={{ width: `${(step / 7) * 100}%` }} /></div><span>~2 MIN</span></div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div className="question" key={step} initial={reduce ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .22 }}>
              {step === 0 && <><h2 className="long">Are you happy to answer 7 quick questions so we can find the best solution for your dating goals?</h2><div className="choices consent-choices"><button type="button" onClick={() => setStep(1)}><span>Absolutely</span><b>↗</b></button><button type="button" onClick={() => setDeclined(true)}><span>Not really</span><b>×</b></button></div></>}
              {step === 1 && <><h2 className="long">What is the #1 outcome you want to achieve in your dating life over the next 90 days?</h2><div className="choices titled-choices">{outcomes.map(option => { const value = labelOf(option); return <button type="button" className={data.outcome === value ? "selected" : ""} onClick={() => choose("outcome", value, 2)} key={value}><span><strong>{option.title}</strong><small>{option.text}</small></span><b>{data.outcome === value ? "✓" : "↗"}</b></button>; })}</div></>}
              {step === 2 && <><h2 className="long">What is the main bottleneck currently holding you back from having the dating life you want?</h2><div className="choices titled-choices">{challenges.map(option => { const value = labelOf(option); return <button type="button" className={data.challenge === value ? "selected" : ""} onClick={() => choose("challenge", value, 3)} key={value}><span><strong>{option.title}</strong><small>{option.text}</small></span><b>{data.challenge === value ? "✓" : "↗"}</b></button>; })}</div></>}
              {step === 3 && <><h2>Where can I reach you?</h2><p className="question-intro"><em>(Note: This data is not shared with 3rd parties)</em></p><div className="contact-grid"><label>First Name<input autoComplete="given-name" value={data.firstName} onChange={e => setData({ ...data, firstName: e.target.value })} placeholder="First Name" /></label><label>Last Name<input autoComplete="family-name" value={data.lastName} onChange={e => setData({ ...data, lastName: e.target.value })} placeholder="Last Name" /></label><label className="email-field-label">Email Address<input className={data.email ? emailValid ? "valid" : "invalid" : ""} type="email" autoComplete="email" aria-invalid={data.email ? !emailValid : undefined} value={data.email} onChange={e => setData({ ...data, email: e.target.value })} placeholder="Email Address" />{data.email && <small className={`validation-status ${emailValid ? "valid" : "invalid"}`}>{emailValid ? "Valid email address" : "Enter a valid email address"}</small>}</label><label className="phone-field-label">Phone Number / WhatsApp<div className={`phone-input-shell${data.phone ? phoneValid ? " valid" : " invalid" : ""}`}><select aria-label="Country calling code" value={phoneCountry} onChange={e => { setPhoneCountry(e.target.value as CountryCode); setData({ ...data, phone: "" }); }}>{countries.map(country => <option value={country.code} key={country.code}>{country.name} +{country.callingCode}</option>)}</select><input type="tel" aria-label="Phone Number / WhatsApp" inputMode="tel" autoComplete="tel-national" aria-invalid={data.phone ? !phoneValid : undefined} value={data.phone} onChange={e => setData({ ...data, phone: new AsYouType(phoneCountry).input(e.target.value) })} placeholder="Phone Number / WhatsApp" /></div>{data.phone && <small className={`validation-status ${phoneValid ? "valid" : "invalid"}`}>{phoneValid ? "Valid phone number" : "Enter a valid phone number"}</small>}</label><p className="contact-section">Where do you currently live?</p><label>Country<select className={data.country ? "" : "empty"} autoComplete="country-name" value={data.country} onChange={e => pickCountry(e.target.value)}><option value="">Choose your country</option>{countries.map(country => <option value={country.name} key={country.code}>{country.name}</option>)}</select></label><label>City<input list="city-options" autoComplete="off" disabled={!data.country} value={data.city} onChange={e => setData({ ...data, city: e.target.value })} placeholder={data.country ? "Start typing your city" : "Choose your country first"} /><datalist id="city-options">{citySuggestions.map(city => <option value={city} key={city} />)}</datalist></label><label>Occupation<input autoComplete="organization-title" value={data.occupation} onChange={e => setData({ ...data, occupation: e.target.value })} placeholder="Occupation" /></label><label className="wide">Instagram Handle (@)<input autoComplete="off" value={data.instagram} onChange={e => setData({ ...data, instagram: e.target.value })} placeholder="Instagram Handle (@)" /></label></div></>}
              {step === 4 && <><h2 className="long">What have you already tried to improve your dating life?</h2><p className="question-intro"><em>(you can select multiple answers)</em></p><div className="choices">{attempts.map(value => <button type="button" aria-pressed={data.tried.includes(value)} className={data.tried.includes(value) ? "selected" : ""} onClick={() => toggleTried(value)} key={value}><span>{value}</span><b>{data.tried.includes(value) ? "✓" : "+"}</b></button>)}</div></>}
              {step === 5 && <><h2 className="long">How important is it for you to improve your dating life right now?</h2><div className="choices titled-choices">{importanceLevels.map(option => { const value = labelOf(option); return <button type="button" className={data.importance === value ? "selected" : ""} onClick={() => choose("importance", value, 6)} key={value}><span><strong>{option.title}</strong><small>{option.text}</small></span><b>{data.importance === value ? "✓" : "↗"}</b></button>; })}</div></>}
              {step === 6 && <><h2 className="long">When would you be ready to start working on your dating life?</h2><div className="choices">{readinessLevels.map(value => <button type="button" className={data.readiness === value ? "selected" : ""} onClick={() => choose("readiness", value, 7)} key={value}><span>{value}</span><b>{data.readiness === value ? "✓" : "↗"}</b></button>)}</div></>}
              {step === 7 && <><div className="offer-card"><p className="offer-label">Premium 1 on 1 mentorship</p><p className="offer-promise">From where you are now to a life of confidence, choice and abundance in your dating life.</p><ul><li>Fully personalized to you</li><li>Hands on, working directly with me</li></ul><p className="offer-price">Programs start at $3,000 USD</p></div><h2 className="long">If we determine that my coaching is the right fit for you, are you in a position to invest in making that happen?</h2><div className="choices budget-choices">{investments.map(option => <button type="button" className={data.investment === option.value ? "selected" : ""} onClick={() => setData({ ...data, investment: option.value })} key={option.value}><span><strong>{option.title}</strong><small>{option.text}</small></span><b>{data.investment === option.value ? "✓" : "↗"}</b></button>)}</div></>}
            </motion.div>
          </AnimatePresence>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">{step > 0 && <button type="button" className="back" onClick={() => setStep(step - 1)}>← Back</button>}{step > 0 && <button className="next" disabled={!valid || submitting}>{submitting ? "Sending…" : step === 7 ? disqualified ? "Continue" : "See available times" : "Continue"}<Arrow /></button>}</div>
        </form> : null}
        {/* Mount once on page arrival; opening, steps and closing preserve the live calendar. */}
        <div className={`booking${showBooking ? "" : " booking-preloading"}`} aria-hidden={!showBooking} inert={!showBooking}>
          <div className="booking-copy">
            <div className="complete-mark">✓</div>
            <p className="eyebrow">ONE LAST STEP</p>
            <h2>Book Your 1 : 1 Call</h2>
            <p>Choose a time below to finish booking your call.</p>
          </div>
          <a className="calendar-fallback" href={calendarLink} target="_blank" rel="noreferrer">Open calendar in a new tab <Arrow /></a>
          {started && <BookingCalendar prefill={prefill} />}
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>;
}

const contactEmail = "don.ramith7@gmail.com";
const legalUpdated = "18 December 2026";

function LegalLinks() {
  const privacy = useRef<HTMLDialogElement>(null);
  const accessibility = useRef<HTMLDialogElement>(null);
  const mail = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;
  const close = <button type="button" className="legal-close" aria-label="Close" onClick={event => (event.currentTarget.closest("dialog") as HTMLDialogElement).close()}>×</button>;
  const backdrop = (event: React.MouseEvent<HTMLDialogElement>) => { if (event.target === event.currentTarget) event.currentTarget.close(); };
  return <>
    <p className="footer-legal"><button type="button" onClick={() => privacy.current?.showModal()}>Privacy</button><span aria-hidden="true">·</span><button type="button" onClick={() => accessibility.current?.showModal()}>Accessibility</button></p>
    <dialog ref={privacy} className="legal-dialog" aria-labelledby="privacy-title" onClick={backdrop}><div className="legal-body" data-lenis-prevent>{close}
      <h2 id="privacy-title">Privacy Policy</h2>
      <h3>Who I am</h3><p>This website is run by Don Ramith, confidence and dating coach. If you have any questions about your data, contact me at {mail}.</p>
      <h3>What I collect</h3><p>When you fill in the application form, I collect your name, email address, phone number, country, city, occupation, Instagram handle (if you give it) and your answers to the questions. If you start the form but don’t finish it, I may still receive the contact details and answers you gave up to that point.</p><p>When you unlock the free guide, I collect your email address.</p><p>When you book a call, Calendly collects your name, email and chosen time.</p>
      <h3>Why I collect it</h3><p>To review your application, contact you about a call, and prepare for our conversation. If you unlock the free guide, I use your email to send you more free content. You can unsubscribe anytime. I only use your data for this. I never sell it and never share it for marketing.</p>
      <h3>Who helps me process it</h3><ul><li><strong>Vercel</strong> hosts this website and counts visits anonymously, without cookies.</li><li><strong>Resend</strong> delivers your application to my inbox and keeps the email list for the free guide.</li><li><strong>Google (Gmail)</strong> is where I receive and store it.</li><li><strong>Calendly</strong> handles call bookings under its own privacy policy.</li></ul><p>Some of these services store data outside your country, including in the United States. They use standard legal safeguards for this.</p>
      <h3>How long I keep it</h3><p>I keep your application as long as needed to talk with you and follow up. If we don’t work together, I delete it on request at any time.</p>
      <h3>Your rights</h3><p>You can ask me to see, correct or delete your data at any time. Email {mail} and I will reply within 30 days. If you live in the EU, UK or Switzerland, you can also complain to your local data protection authority.</p>
      <h3>Cookies</h3><p>This website does not use advertising or tracking cookies. If you unlock the free guide, one small cookie remembers that, so it stays open for you. The booking calendar (Calendly) may set its own cookies when it loads.</p>
      <p className="legal-date">Last updated: {legalUpdated}</p>
    </div></dialog>
    <dialog ref={accessibility} className="legal-dialog" aria-labelledby="accessibility-title" onClick={backdrop}><div className="legal-body" data-lenis-prevent>{close}
      <h2 id="accessibility-title">Accessibility</h2>
      <p>I want this website to be easy to use for everyone, including people with disabilities. I aim to meet the WCAG 2.2 AA standard and keep improving the site.</p>
      <p>Some testimonial videos don’t have captions yet. The booking calendar is provided by Calendly.</p>
      <p>If anything on this site is hard for you to use, message me on Instagram <a href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">@donramith</a> or email {mail}, and I’ll help you apply or book your call another way.</p>
      <p className="legal-date">Last updated: {legalUpdated}</p>
    </div></dialog>
  </>;
}

export function LandingPage() {
  const [apply, setApply] = useState(false);
  const [applyStarted, setApplyStarted] = useState(false);
  const openApply = () => { setApplyStarted(true); setApply(true); };
  // donramith.com/?book opens the application form straight away (links from the DMs and the free guide).
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("book")) return;
    const timer = window.setTimeout(() => { setApplyStarted(true); setApply(true); }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const testimonialTrack = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const reveal = reduce ? {} : { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: false, amount: .2 }, transition: { duration: .9, ease } };
  function slideTestimonials(direction: -1 | 1) {
    testimonialTrack.current?.scrollBy({ left: direction * Math.min(testimonialTrack.current.clientWidth * .82, 430), behavior: reduce ? "auto" : "smooth" });
  }
  function pauseOtherTestimonials(current: HTMLVideoElement) {
    testimonialTrack.current?.querySelectorAll("video").forEach(video => { if (video !== current) video.pause(); });
  }
  return <main>
    <SmoothScroll />
    <ScrollProgress />
    <nav><a className="wordmark" href="#top">DON <i>RAMITH</i></a><div className="nav-links"><GuideMenu /><a href="#method">The method</a><a href="#testimonials">Testimonials</a><a href="#faq">FAQ</a><button onClick={openApply}>Book Your Call <Arrow /></button></div></nav>
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1><span className="hero-line"><span>Confident at work.</span></span><span className="hero-line"><span>Frozen around</span></span><span className="hero-line"><span><em>women?</em></span></span></h1>
        <p className="lede hero-fade">Skill beats looks. I help successful men build the confidence and charisma to match their professional success. The result is abundance: the freedom to choose the right partner instead of settling. One-on-one mentorship, online or in person.</p>
        <div className="hero-actions hero-fade hero-fade-late"><button className="primary" onClick={openApply}>Book Your 1 : 1 Call <Arrow /></button></div>
      </div>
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
      <div className="testimonial-track" ref={testimonialTrack} tabIndex={0} role="region" aria-label="Client testimonial videos">{testimonials.map((file, index) => <article className="testimonial-video" key={file}>
        {/* Captions can be added once transcripts are available. */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video controls playsInline preload="none" poster={`/testimonials/${file.replace(".mp4", ".jpg")}`} onPlay={event => pauseOtherTestimonials(event.currentTarget)}><source src={`/testimonials/${file}`} type="video/mp4" />Your browser does not support HTML video.</video>
        <div><span>CLIENT STORY</span><b>{String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</b></div>
      </article>)}</div>
    </section>

    <section className="outcomes" aria-labelledby="pain-title">
      <motion.div className="outcomes-head" {...reveal}>
        <h2 id="pain-title">Sound familiar?</h2><TitleRule />
        <p>If more than one of these sounds like you, you’re exactly who I work with.</p>
      </motion.div>
      <div className="outcomes-grid">{painPoints.map(({ Icon, title, description }, index) =>
        <motion.article key={title} initial={reduce ? false : { opacity: 0, y: 56 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .85, ease, delay: index % 3 * .12 }}>
          <span className="outcome-icon" aria-hidden="true"><Icon /></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </motion.article>
      )}</div>
    </section>

    <motion.section className="my-story" id="story" {...reveal}>
      <motion.div className="my-story-image" initial={reduce ? false : { clipPath: "inset(14% 14% 14% 14%)", scale: 1.12 }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }} viewport={{ once: true, amount: .3 }} transition={{ duration: 1.3, ease }}><Image src="/hero-don-beach-walk.webp" alt="Ramith walking and talking on the beach" fill sizes="(max-width: 800px) 100vw, 54vw" /></motion.div>
      <div className="my-story-copy">
        <p className="section-index">MY STORY</p>
        <h2>Hi, I’m <em>Ramith.</em></h2>
        <p>I’m a Sri Lankan who grew up as a minority in Switzerland, and I was never the tallest guy in the room. I played tennis at a high level, and for years it was my whole life. Between training and online school, my social life simply didn’t exist.</p>
        <p>At 19, that dream ended. And when I looked up, I realised how far behind I was. Guys my age had years of experience with people and with women. I had almost none. I didn’t know how to hold a real conversation, let alone attract a woman I liked.</p>
        <p>That feeling of being so far behind became my motivation. I became obsessed with getting better with women and with people. For years I invested my time, my energy and my money into it. I read everything I could find, learned from mentors, and went out to practise again and again, until I understood why things work, not just what to do.</p>
        <p>It changed far more than my dating life. I became more confident everywhere, more charismatic with people, someone others genuinely want to be around. And I proved to myself that <strong>skill beats looks.</strong></p>
        <p>Then I put it all together into one method: The Charisma Ladder. Since 2019 I’ve used it to coach men around the world, one on one, online and in person.</p>
        <button className="primary" onClick={openApply}>Book Your 1 : 1 Call <Arrow /></button>
      </div>
    </motion.section>

    <section className="how-section" id="method">
      <motion.div className="how-head" {...reveal}><p className="section-index">MY METHOD</p><h2>The Charisma Ladder</h2><TitleRule /><p>One challenge a week, built for exactly where you are. A ladder for every part of the game:</p>
        <div className="ladder-skills">{ladderSkills.map((skill, index) => <motion.span key={skill} className={skill === "And more" ? "skill-more" : undefined} initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, ease, delay: .2 + index * .07 }}>{skill}</motion.span>)}</div>
      </motion.div>
      <Ladder />
    </section>

    <section className="framework" aria-labelledby="framework-title">
      <motion.div {...reveal}><p className="section-index">THE FRAMEWORK BEHIND IT</p></motion.div>
      <h2 id="framework-title" className="framework-steps">{frameworkSteps.map((step, index) => <Fragment key={step}>{index > 0 && <motion.i aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false, amount: .8 }} transition={{ duration: .5, ease, delay: index * .18 }} />}<motion.span initial={reduce ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .8 }} transition={{ duration: .7, ease, delay: index * .18 }}>{step}</motion.span></Fragment>)}</h2>
      <motion.p className="framework-copy" {...reveal}>Most men leave every conversation to chance. After years of practice, analysis and study, I put together my own framework. Five steps that take you from hello to a date, predictably. Inside the coaching, we go deep into every step until it becomes second nature.</motion.p>
    </section>

    <motion.section className="transformation" {...reveal}>
      <div className="transformation-head"><h2>The Transformation</h2><TitleRule /><p>This is what changes when you commit.</p></div>
      <div className="comparison" role="table" aria-label="Before and after coaching">
        <div className="comparison-head" role="row"><div className="comparison-label before-label" role="columnheader">BEFORE</div>
        <div className="comparison-label after-label" role="columnheader">AFTER</div></div>
        {[
          ...transformRows,
        ].map(([before, after], index) => <motion.div className="comparison-row" role="row" key={before} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .6 }} transition={{ duration: .7, ease, delay: index * .05 }}>
          <div className="before-item" role="cell"><b aria-hidden="true">×</b><span>{before}</span></div>
          <div className="after-item" role="cell"><b aria-hidden="true">✓</b><span>{after}</span></div>
        </motion.div>)}
      </div>
    </motion.section>

    <section className="outcomes" aria-labelledby="ways-title" id="coaching">
      <motion.div className="outcomes-head" {...reveal}>
        <h2 id="ways-title">Ways to work with me</h2><TitleRule />
        <p>One method, three formats. We choose the right one for you on your call.</p>
      </motion.div>
      <div className="outcomes-grid">{ways.map(({ Icon, badge, title, description }, index) =>
        <motion.article className="way-card" key={title} initial={reduce ? false : { opacity: 0, y: 56 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .85, ease, delay: index % 3 * .12 }}>
          <span className="way-badge">{badge}</span><span className="outcome-icon" aria-hidden="true"><Icon /></span>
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

    <section className="faq" id="faq"><motion.div className="faq-head" {...reveal}><p className="section-index">FAQ</p><h2>Frequently asked<br/><em>questions.</em></h2></motion.div><div className="faq-list">{faqs.map(([question,answer],i)=><motion.div className={`faq-item${openFaq === i ? " open" : ""}`} key={question} {...reveal} transition={{ duration:.4, delay:i*.05 }}><button className="faq-question" type="button" aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{question}</span><b aria-hidden="true">+</b></button><div className="faq-answer-shell"><button id={`faq-answer-${i}`} className="faq-answer" type="button" tabIndex={openFaq === i ? 0 : -1} onClick={() => setOpenFaq(null)}><span>{answer.split("\n\n").map((paragraph, index) => <Fragment key={paragraph}>{index > 0 && <><br/><br/></>}{paragraph}</Fragment>)}</span></button></div></motion.div>)}</div></section>

    <section className="final-cta"><motion.div {...reveal}><h2>A few months<br/><em>from now...</em></h2><p className="final-cta-copy">You’ll either wish you had started today, or be grateful you did.</p><p className="final-cta-note">Limited spots available each month.</p><button className="primary" onClick={openApply}>Book Your 1 : 1 Call <Arrow /></button><p className="final-cta-social"><a href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">Instagram <Arrow /></a><a href="https://youtube.com/@donramith?sub_confirmation=1" target="_blank" rel="noreferrer">YouTube <Arrow /></a></p></motion.div></section>
    <footer><a className="wordmark" href="#top">DON <i>RAMITH</i></a><p>SKILL BEATS LOOKS · CHOOSE FROM ABUNDANCE</p><div role="navigation" aria-label="Social links"><a href="https://www.instagram.com/donramith/" target="_blank" rel="noreferrer">Instagram</a><a href="https://youtube.com/@donramith?sub_confirmation=1" target="_blank" rel="noreferrer">YouTube</a><span>© 2026</span></div><LegalLinks /></footer>
    <Application open={apply} started={applyStarted} close={() => setApply(false)} />
  </main>;
}
