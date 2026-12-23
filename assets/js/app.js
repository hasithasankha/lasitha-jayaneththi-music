// ==========================================================================
//  Lasitha Jayaneththi Arachchige — Lyricist
//  React 18 + Framer Motion (ES modules, no build step) + Lenis smooth scroll
// ==========================================================================
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
  useVelocity,
  useAnimationFrame,
  useInView,
  animate,
} from "framer-motion";
import htm from "htm";
import Lenis from "lenis";
import {
  LINKS, SONGS, FILTERS, MARQUEE, STATS, COLLABORATORS, PROCESS, SERVICES, THEME, AWARD, AWARDS,
} from "./data.js";

const html = htm.bind(React.createElement);
const EASE = [0.22, 1, 0.36, 1];
const EASE_IO = [0.76, 0, 0.24, 1];
const PHOTOS = ["images/opt/photo-1.jpg", "images/opt/photo-2.jpg", "images/opt/photo-3.jpg"];
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

/* ---------------------------------------------------------------- scroll */
let lenis = null;
function startLenis() {
  if (REDUCED || lenis) return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
  const raf = (t) => { lenis && lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
function scrollToId(id) {
  const el = id === "top" ? 0 : document.getElementById(id);
  if (lenis) lenis.scrollTo(el, { offset: id === "top" ? 0 : -40, duration: 1.6 });
  else if (el === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else el && el.scrollIntoView({ behavior: "smooth" });
}

/* ----------------------------------------------------------------- icons */
const Icon = {
  arrow: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>`,
  down: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg>`,
  up: () => html`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg>`,
  prev: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>`,
  next: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>`,
  play: () => html`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z" /></svg>`,
  star: () => html`<svg className="marquee__star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>`,
  youtube: () => html`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" /></svg>`,
  spotify: () => html`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1 .25c-2.85-1.74-6.43-2.13-10.66-1.17a.75.75 0 1 1-.33-1.46c4.62-1.06 8.6-.6 11.74 1.33.36.22.47.69.25 1.05zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.26-2-8.23-2.59-12.09-1.42a.94.94 0 1 1-.55-1.8c4.4-1.33 9.88-.68 13.62 1.62.44.27.58.85.31 1.29zm.13-3.4C15.18 8.3 8.73 8.08 5 9.21a1.13 1.13 0 1 1-.65-2.16c4.28-1.3 11.4-1.05 15.9 1.62a1.13 1.13 0 0 1-1.15 1.95z" /></svg>`,
  mail: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>`,
  copy: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>`,
  check: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>`,
  search: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>`,
  close: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>`,
  trophy: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>`,
  facebook: () => html`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" /></svg>`,
  instagram: () => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>`,
  listen: () => html`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M4 24h4M12 16v16M18 10v28M24 18v12M30 6v36M36 14v20M42 22v4" /></svg>`,
  eye: () => html`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 24s7.5-13 21-13 21 13 21 13-7.5 13-21 13S3 24 3 24z" /><circle cx="24" cy="24" r="6.5" /></svg>`,
  pen: () => html`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"><path d="M30 6l12 12L18 42H6V30L30 6zM26 10l12 12" /></svg>`,
  note: () => html`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M18 36V10l24-5v26" /><circle cx="12" cy="36" r="6" /><circle cx="36" cy="31" r="6" /></svg>`,
};
const STEP_ICONS = [Icon.listen, Icon.eye, Icon.pen, Icon.note];

/* --------------------------------------------------------------- helpers */
const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

// "text with *emphasis*" → nodes
const rich = (s) => s.split("*").map((part, i) => (i % 2 ? html`<em key=${i}>${part}</em>` : part));

function Reveal({ children, delay = 0, y = 40, className, as = "div", ...rest }) {
  const M = motion[as];
  return html`<${M}
    className=${className}
    initial=${{ opacity: 0, y }}
    whileInView=${{ opacity: 1, y: 0 }}
    viewport=${{ once: true, margin: "0px 0px -12% 0px" }}
    transition=${{ duration: 1.1, ease: EASE, delay }}
    ...${rest}
  >${children}<//>`;
}

// Masked line-by-line headline reveal (observes parent so translated spans never stall)
function Lines({ lines, className, as = "h2", delay = 0, stagger = 0.09 }) {
  const Tag = as;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return html`<${Tag} ref=${ref} className=${className}>
    ${lines.map((line, i) => html`
      <span className="line-mask" key=${i}>
        <${motion.span}
          initial=${{ y: "108%" }}
          animate=${inView ? { y: "0%" } : { y: "108%" }}
          transition=${{ duration: 1.05, ease: EASE, delay: delay + i * stagger }}
        >${line}<//>
      </span>`)}
  <//>`;
}

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return html`<span ref=${ref}>${v}<sup>${suffix}</sup></span>`;
}

function SectionHead({ eyebrow, title, num, children }) {
  return html`<div className="section-head">
    <div>
      <${Reveal} as="span" className="eyebrow" y=${16}>${eyebrow}<//>
      <div style=${{ height: "1.4rem" }} />
      <${Lines} className="section-title" lines=${title} />
    </div>
    ${children || (num && html`<${Reveal} className="section-num" delay=${0.2}>${num}<//>`)}
  </div>`;
}

/* ------------------------------------------------------------- preloader */
function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const img = new Image();
    img.src = PHOTOS[0];
    const c = animate(0, 100, {
      duration: REDUCED ? 0.3 : 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        const finish = () => setTimeout(onDone, 200);
        img.complete ? finish() : (img.onload = img.onerror = finish);
      },
    });
    return () => c.stop();
  }, []);

  return html`<${motion.div}
    className="preloader"
    exit=${{ clipPath: "inset(0 0 100% 0)", transition: { duration: 1.1, ease: EASE_IO } }}
    style=${{ clipPath: "inset(0 0 0% 0)" }}
  >
    <div className="preloader__inner">
      <div className="preloader__name">
        <span className="line-mask"><${motion.span} initial=${{ y: "110%" }} animate=${{ y: 0 }} transition=${{ duration: 1, ease: EASE, delay: 0.1 }}>Lasitha <em>Jayaneththi</em><//></span>
      </div>
      <${motion.div} className="eyebrow" style=${{ marginTop: "1.2rem", justifyContent: "center" }} initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} transition=${{ delay: 0.5, duration: 0.8 }}>Lyricist<//>
      <div className="preloader__bar"><span style=${{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
    <div className="preloader__si">${THEME.si}</div>
    <div className="preloader__count">${String(n).padStart(3, "0")}</div>
  <//>`;
}

/* ---------------------------------------------------------------- cursor */
function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 42, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 600, damping: 42, mass: 0.35 });
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      const lab = t && t.closest("[data-cursor]");
      setLabel(lab ? lab.getAttribute("data-cursor") : "");
      setHover(!!(t && t.closest("a, button, input, textarea, select, label")));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const size = label ? 84 : hover ? 46 : 10;
  return html`<${motion.div} className="cursor" style=${{ x: sx, y: sy }}>
    <${motion.div}
      className="cursor__dot"
      animate=${{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
      transition=${{ duration: 0.45, ease: EASE }}
    >
      <${AnimatePresence}>
        ${label && html`<${motion.span} key=${label} className="cursor__label" initial=${{ opacity: 0, scale: 0.6 }} animate=${{ opacity: 1, scale: 1 }} exit=${{ opacity: 0 }}>${label}<//>`}
      <//>
    <//>
  <//>`;
}

/* ------------------------------------------------------------------- nav */
const NAV = [
  { id: "awards", label: "Awards", n: "01" },
  { id: "about", label: "About", n: "02" },
  { id: "works", label: "Works", n: "03" },
  { id: "process", label: "Craft", n: "04" },
  { id: "listen", label: "Listen", n: "05" },
  { id: "contact", label: "Contact", n: "06" },
];

function Nav({ ready }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() || 0;
    setScrolled(v > 40);
    setHidden(v > prev && v > 500);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(({ id }) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, [ready]);

  useEffect(() => {
    if (!lenis) return;
    open ? lenis.stop() : lenis.start();
  }, [open]);

  const go = (id) => (e) => { e.preventDefault(); setOpen(false); setTimeout(() => scrollToId(id), open ? 450 : 0); };

  return html`
    <${motion.header}
      className=${"nav" + (scrolled && !open ? " is-scrolled" : "")}
      initial=${{ y: -100 }}
      animate=${{ y: ready && (!hidden || open) ? 0 : -100 }}
      transition=${{ duration: 0.8, ease: EASE, delay: ready && !scrolled ? 0.9 : 0 }}
    >
      <div className="container nav__inner">
        <a href="#top" className="brand" onClick=${go("top")} aria-label="Home">
          <span className="brand__mark">L</span>
          <span className="brand__text">
            <span className="brand__name" style=${{ display: "block" }}>Lasitha Jayaneththi</span>
            <span className="brand__role">Lyricist</span>
          </span>
        </a>
        <ul className="nav__links">
          ${NAV.map((l) => html`<li key=${l.id}><a href=${"#" + l.id} onClick=${go(l.id)} className=${"nav__link" + (active === l.id ? " is-active" : "")}>${l.label}</a></li>`)}
        </ul>
        <div className="nav__cta">
          <a className="btn" href="#contact" onClick=${go("contact")}>Work together <${Icon.arrow} /></a>
          <button className=${"burger" + (open ? " is-open" : "")} onClick=${() => setOpen(!open)} aria-label="Menu" aria-expanded=${open}><span /><span /></button>
        </div>
      </div>
    <//>
    <${AnimatePresence}>
      ${open && html`<${motion.nav}
        key="mm"
        className="mobile-menu"
        initial=${{ clipPath: "inset(0 0 100% 0)" }}
        animate=${{ clipPath: "inset(0 0 0% 0)" }}
        exit=${{ clipPath: "inset(0 0 100% 0)" }}
        transition=${{ duration: 0.8, ease: EASE_IO }}
      >
        <ul>
          ${NAV.map((l, i) => html`<li key=${l.id}>
            <${motion.a} href=${"#" + l.id} onClick=${go(l.id)}
              initial=${{ y: "100%" }} animate=${{ y: 0 }} exit=${{ y: "100%" }}
              transition=${{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
            >${l.label} <small>${l.n}</small><//>
          </li>`)}
        </ul>
        <${motion.div} className="mobile-menu__foot" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} transition=${{ delay: 0.6 }}>
          <a href=${LINKS.facebook} target="_blank" rel="noopener">Facebook</a>
          <a href=${LINKS.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href=${LINKS.youtube} target="_blank" rel="noopener">YouTube</a>
          <a href=${LINKS.spotify} target="_blank" rel="noopener">Spotify</a>
        <//>
      <//>`}
    <//>`;
}

/* ------------------------------------------------------------------ hero */
function Chars({ text, ready, delay = 0 }) {
  return [...text].map((c, i) => html`<${motion.span}
    key=${i}
    className="hero__char"
    initial=${{ y: "115%" }}
    animate=${ready ? { y: "0%" } : { y: "115%" }}
    transition=${{ duration: 1.25, ease: EASE, delay: delay + i * 0.035 }}
  >${c}<//>`);
}

function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const fadeIn = (d) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease: EASE, delay: d },
  });

  return html`<section className="hero" id="top" ref=${ref}>
    <${motion.div} className="hero__media" style=${{ y: imgY }}>
      <${motion.img}
        src=${PHOTOS[0]}
        alt="Lasitha Jayaneththi Arachchige at the microphone"
        initial=${{ scale: 1.25, opacity: 0 }}
        animate=${ready ? { scale: 1, opacity: 1 } : {}}
        transition=${{ duration: 2.4, ease: EASE }}
      />
    <//>
    <div className="hero__shade" />

    <${motion.div} className="hero__side" ...${fadeIn(1.6)}>Words · Melody · Memory<//>

    <${motion.div} className="hero__content" style=${{ y: contentY, opacity: fade }}>
      <div className="container">
        <div className="hero__top">
          <${motion.span} className="eyebrow" ...${fadeIn(0.5)}>Sinhala Song Lyricist<//>
          <${motion.span} className="hero__si" ...${fadeIn(0.65)}>ගීත පද රචක<//>
          <${motion.a} href="#awards" className="hero__award" onClick=${(e) => { e.preventDefault(); scrollToId("awards"); }} ...${fadeIn(0.8)}>
            <${Icon.star} /> ${AWARD.title} · ${AWARD.year}
          <//>
        </div>

        <h1 className="hero__title" aria-label="Lasitha Jayaneththi Arachchige">
          <span className="row"><${Chars} text="Lasitha" ready=${ready} delay=${0.35} /></span>
          <span className="row row--indent"><em><${Chars} text="Jayaneththi" ready=${ready} delay=${0.55} /></em></span>
          <span className="row"><${Chars} text="Arachchige" ready=${ready} delay=${0.75} /></span>
        </h1>

        <${motion.div}
          className="hero__bottom"
          initial=${{ opacity: 0 }}
          animate=${ready ? { opacity: 1 } : {}}
          transition=${{ duration: 1, delay: 1.2 }}
        >
          <${motion.blockquote} className="hero__theme" ...${fadeIn(1.25)}>
            <p className="hero__theme-si">“${THEME.si}”</p>
            <p className="hero__theme-en">${THEME.en}</p>
          <//>
          <${motion.div} className="hero__actions" ...${fadeIn(1.4)}>
            <a className="btn btn--solid" href="#works" onClick=${(e) => { e.preventDefault(); scrollToId("works"); }}>Explore works <${Icon.arrow} /></a>
            <a className="btn" href=${LINKS.spotify} target="_blank" rel="noopener">Listen on Spotify <${Icon.arrow} /></a>
          <//>
          <${motion.button} className="scroll-cue" onClick=${() => scrollToId("about")} ...${fadeIn(1.6)}>
            Scroll<span className="scroll-cue__line" />
          <//>
        <//>
      </div>
    <//>
  </section>`;
}

/* --------------------------------------------------------------- marquee */
function Marquee({ items, base = -2.2 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (REDUCED) return;
    let by = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    by += dir.current * by * f;
    baseX.set(baseX.get() + by);
  });

  const row = items.map((t, i) => html`<span className="marquee__item" key=${i}>${t}<${Icon.star} /></span>`);
  return html`<div className="marquee" aria-hidden="true">
    <${motion.div} className="marquee__track" style=${{ x }}>${row}${row.map((r, i) => React.cloneElement(r, { key: "b" + i }))}<//>
  </div>`;
}

/* ---------------------------------------------------------------- awards */
function Award() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return html`<section className="section awards" id="awards">
    <div className="container">
      <${SectionHead}
        eyebrow="Awards & Honours — 2026"
        title=${[html`Honours`, html`<em>& recognition</em>`]}
      >
        <${Reveal} className="awards__sub" delay=${0.15}>
          <span className="si">වසරේ හොඳම ගීත රචකයා ලෙස පිදුම් ලැබූ සම්මාන</span>
          <span>Two major national & international honours celebrating Sinhala songwriting in 2026.</span>
        <//>
      <//>

      <div className="awards__grid">
        ${AWARDS.map((a, idx) => html`<${Reveal} className="award-card" key=${a.id} delay=${idx * 0.1}>
          <div className="award-card__head">
            <div className="award-card__badge">
              <${Icon.trophy} /> ${a.event} · ${a.year}
            </div>
            <span className="award-card__num">${String(idx + 1).padStart(2, "0")}</span>
          </div>

          <h3 className="award-card__title">${a.title}</h3>
          <p className="award-card__si">${a.si}</p>
          <p className="award-card__summary">${a.summary}</p>

          <div className="award-card__meta">
            <span>${a.date}</span>
            <span>${a.venue}</span>
          </div>

          <div className="award-gallery">
            ${a.photos.map((p, k) => html`<button
              key=${p.src}
              type="button"
              className=${"award-photo" + (k === 0 ? " award-photo--main" : "")}
              onClick=${() => setLightbox(p)}
              data-cursor="View"
              aria-label=${"View " + p.caption}
            >
              <img src=${p.src} alt=${p.caption} loading="lazy" />
              <span className="award-photo__label">${p.label}</span>
            </button>`)}
          </div>
        <//>`)}
      </div>
    </div>

    <${AnimatePresence}>
      ${lightbox && html`<${motion.div}
        key="lb"
        className="lightbox"
        initial=${{ opacity: 0 }}
        animate=${{ opacity: 1 }}
        exit=${{ opacity: 0 }}
        onClick=${() => setLightbox(null)}
      >
        <button type="button" className="lightbox__close" onClick=${() => setLightbox(null)} aria-label="Close">
          <${Icon.close} />
        </button>
        <${motion.figure}
          className="lightbox__fig"
          initial=${{ scale: 0.94, opacity: 0 }}
          animate=${{ scale: 1, opacity: 1 }}
          exit=${{ scale: 0.94, opacity: 0 }}
          transition=${{ duration: 0.35, ease: EASE }}
          onClick=${(e) => e.stopPropagation()}
        >
          <img src=${lightbox.src} alt=${lightbox.caption} />
          <figcaption>${lightbox.caption}</figcaption>
        <//>
      <//>`}
    <//>
  </section>`;
}

/* ----------------------------------------------------------------- about */
function About() {
  const fig = useRef(null);
  const { scrollYProgress } = useScroll({ target: fig, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "4%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(18% 10% 18% 10%)", "inset(0% 0% 0% 0%)"]);

  return html`<section className="section about" id="about">
    <div className="container">
      <div className="about__grid">
        <div className="about__figure" ref=${fig}>
          <${motion.div} className="about__frame" style=${{ clipPath: clip }}>
            <${motion.img} src=${PHOTOS[2]} alt="Lasitha writing lyrics by hand" style=${{ y: imgY }} loading="lazy" />
            <div className="about__badge"><span>pen & paper, always.</span></div>
          <//>
          <div className="about__caption"><span>Portrait</span><span>Sri Lanka</span></div>
        </div>

        <div>
          <${Reveal} as="span" className="eyebrow" y=${16}>About — 01<//>
          <${Lines}
            as="p"
            className="about__statement"
            lines=${[
              html`A lyricist who turns`,
              html`<em>quiet feelings</em> into lines`,
              html`a whole island sings.`,
            ]}
          />
          <div className="about__body">
            <${Reveal}>
              <p>Lasitha Jayaneththi Arachchige is an award-winning Sri Lankan lyricist, writer and music artist — honoured as <strong>The Best Lyricist of the Year</strong> at Iconic Awards Sri Lanka 2026 and <strong>Best Songwriter of the Year</strong> at Asia Popular Grand Awards 2026. His catalogue spans over 120 Sinhala songs, from Ale Mal and Rangana to Raagi Raagi and Trip Eka Pandarin.</p>
            <//>
            <${Reveal} delay=${0.12}>
              <p>Working with composers such as Dilshan L Silva and voices like Kanchana Anuradhi, Dimanka Wellalage, Hana Safa and Dinuli Damsandi, his writing moves between love ballads, playful pop, festive songs and devotional verse. He has also contributed to the music of the film Kambili (2024).</p>
              <p>For him, a lyric is never just words. It is a feeling, written to be sung.</p>
            <//>
          </div>
          <${Reveal} className="about__si" delay=${0.1}>
            “${THEME.si}”
            <small>— Lasitha Jayaneththi Arachchige</small>
          <//>

          <div className="stats">
            ${STATS.map((s, i) => html`<${Reveal} className="stat" key=${i} delay=${i * 0.08}>
              <div className="stat__num"><${Counter} to=${s.value} suffix=${s.suffix} /></div>
              <div className="stat__label">${s.label}</div>
            <//>`)}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

/* ----------------------------------------------------------------- works */
function WorkRow({ song, onEnter }) {
  return html`<li className="work">
    <${motion.div} initial="rest" animate="rest" whileHover="hover" onMouseEnter=${() => onEnter(song)} data-cursor="Listen">
      <${motion.div} className="work__fill" variants=${{ rest: { scaleY: 0 }, hover: { scaleY: 1 } }} transition=${{ duration: 0.45, ease: EASE }} />
      <a className="work__link" href=${song.url} target="_blank" rel="noopener">
        <span className="work__idx">${String(song.num).padStart(2, "0")}</span>
        <${motion.span} className="work__title" variants=${{ rest: { x: 0 }, hover: { x: 12 } }} transition=${{ duration: 0.45, ease: EASE }}>
          ${song.title}
          <span className="work__title-artist">${song.artist}</span>
        <//>
        <span className="work__artist"><small>Voice</small>${song.artist}</span>
        <span className="work__tag">${song.tag}</span>
        <span className="work__arrow"><${Icon.arrow} /></span>
      </a>
    <//>
  </li>`;
}

function Works() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(15);
  const [active, setActive] = useState(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26 });
  const y = useSpring(my, { stiffness: 220, damping: 26 });
  const rotate = useTransform(useVelocity(x), [-1500, 1500], [-10, 10], { clamp: true });

  const q = query.trim().toLowerCase();
  const filtered = SONGS.filter((s) => {
    const matchTag = filter === "All" || s.tag === filter;
    const matchQuery = !q || s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q);
    return matchTag && matchQuery;
  });
  const shown = q ? filtered : filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  const onSelectFilter = (f) => { setFilter(f); setVisible(15); };
  const onMove = (e) => { mx.set(e.clientX + 30); my.set(e.clientY - 100); };

  return html`<section className="section works" id="works">
    <div className="container">
      <${SectionHead} eyebrow="Discography · ${SONGS.length} Songs" title=${[html`Songs`, html`<em>written</em>`]}>
        <${Reveal} className="works__controls" delay=${0.15}>
          <div className="works__search">
            <${Icon.search} />
            <input
              type="search"
              value=${query}
              onInput=${(e) => setQuery(e.target.value)}
              placeholder="Search song or artist..."
              aria-label="Search song or artist"
            />
            ${query && html`<button type="button" className="works__clear" onClick=${() => setQuery("")} aria-label="Clear search"><${Icon.close} /></button>`}
          </div>
          <div className="works__filters">
            ${FILTERS.map((f) => {
              const count = f === "All" ? SONGS.length : SONGS.filter((s) => s.tag === f).length;
              return html`<button key=${f} type="button" className=${"chip" + (filter === f ? " is-active" : "")} onClick=${() => onSelectFilter(f)}>
                ${filter === f && html`<${motion.div} layoutId="chipbg" className="chip__bg" transition=${{ type: "spring", stiffness: 380, damping: 32 }} />`}
                <span className="chip__label">${f} <small className="chip__count">${count}</small></span>
              </button>`;
            })}
          </div>
        <//>
      <//>

      <ul className="works__list" onMouseMove=${onMove} onMouseLeave=${() => setActive(null)}>
        ${shown.length > 0
          ? shown.map((s) => html`<${WorkRow} key=${s.id} song=${s} onEnter=${setActive} />`)
          : html`<li className="works__empty">No songs found for “${query}”.</li>`}
      </ul>

      <div className="works__foot">
        <div className="works__more">
          ${remaining > 0 && html`
            <button type="button" className="btn btn--solid" onClick=${() => setVisible((v) => v + 25)}>
              Load more (${Math.min(25, remaining)})
            </button>
            <button type="button" className="btn" onClick=${() => setVisible(filtered.length)}>
              Show all ${filtered.length} songs
            </button>
          `}
          ${remaining <= 0 && filtered.length > 15 && !q && html`
            <button type="button" className="btn" onClick=${() => { setVisible(15); scrollToId("works"); }}>
              Show less
            </button>
          `}
        </div>
        <span className="works__count">Showing ${shown.length} of ${filtered.length} songs</span>
        <a className="btn" href=${LINKS.youtube} target="_blank" rel="noopener">Listen on YouTube <${Icon.arrow} /></a>
      </div>
    </div>

    ${FINE_POINTER && html`<${AnimatePresence}>
      ${active && html`<${motion.div}
        key="preview"
        className="works__preview"
        style=${{ x, y, rotate }}
        initial=${{ opacity: 0, scale: 0.6 }}
        animate=${{ opacity: 1, scale: 1 }}
        exit=${{ opacity: 0, scale: 0.6 }}
        transition=${{ duration: 0.4, ease: EASE }}
      >
        ${PHOTOS.map((p, i) => html`<${motion.img} key=${p} src=${p} alt="" style=${{ position: "absolute", inset: 0 }}
          animate=${{ opacity: active.id % 3 === i ? 1 : 0, scale: active.id % 3 === i ? 1 : 1.15 }}
          transition=${{ duration: 0.5, ease: EASE }} />`)}
        <div className="works__preview-label">${active.artist}</div>
      <//>`}
    <//>`}
  </section>`;
}

/* ------------------------------------------------------------- manifesto */
const MANIFESTO_SI = "Lyrics කියන්නේ වචන නෙමෙයි *හැගීම්වලට*";

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [10, 0]);
  const em = word.startsWith("*");
  return html`<${motion.span} className=${"manifesto__word" + (em ? " is-em" : "")} style=${{ opacity, y }}>${word.replace(/\*/g, "")}<//>`;
}

function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = MANIFESTO_SI.split(" ");
  const bgScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.3]);
  const subOpacity = useTransform(scrollYProgress, [0.65, 0.9], [0.25, 1]);
  return html`<section className="manifesto" ref=${ref}>
    <div className="manifesto__sticky">
      <${motion.div} className="manifesto__bg" style=${{ scale: bgScale }} />
      <div className="container">
        <${Reveal} as="span" className="eyebrow" y=${16}>Signature Theme<//>
        <div style=${{ height: "2rem" }} />
        <p className="manifesto__text manifesto__text--si">
          ${words.map((w, i) => {
            const start = 0.08 + (i / words.length) * 0.65;
            return html`<${Word} key=${i} word=${w} progress=${scrollYProgress} range=${[start, start + 0.65 / words.length + 0.04]} />`;
          })}
        </p>
        <${motion.div} className="manifesto__meta" style=${{ opacity: subOpacity }}>
          <span className="manifesto__en">“${THEME.en}”</span>
          <span className="manifesto__by">— Lasitha Jayaneththi Arachchige</span>
        <//>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------- process */
function Process() {
  return html`<section className="section process" id="process">
    <div className="container">
      <${SectionHead} eyebrow="The Craft — 03" title=${[html`From silence`, html`<em>to song</em>`]} num="Four movements" />
      <div className="process__grid">
        ${PROCESS.map((p, i) => {
          const I = STEP_ICONS[i];
          return html`<${Reveal} className="step" key=${i} delay=${i * 0.1}>
            <div className="step__glow" />
            <span className="step__num">${["i.", "ii.", "iii.", "iv."][i]}</span>
            <span className="step__icon"><${I} /></span>
            <span className="step__si">${p.si}</span>
            <h3 className="step__title">${p.title}</h3>
            <p className="step__text">${p.text}</p>
          <//>`;
        })}
      </div>
    </div>
  </section>`;
}

/* ---------------------------------------------------------------- studio */
function Studio() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return html`<section className="studio" ref=${ref}>
    <${motion.div} className="studio__media" style=${{ scale, y }}>
      <img src=${PHOTOS[1]} alt="Lasitha at his writing desk in the studio" loading="lazy" />
    <//>
    <div className="studio__shade" />
    <div className="studio__content">
      <div className="container">
        <blockquote className="studio__quote">
          <${Lines} as="span" lines=${[html`“Every melody`, html`is waiting for`, html`its words.”`]} />
          <${Reveal} as="span" className="studio__cite" delay=${0.4}>— At the writing desk<//>
        </blockquote>
      </div>
    </div>
  </section>`;
}

/* ---------------------------------------------------------------- listen */
function Listen() {
  return html`<section className="section listen" id="listen">
    <div className="container">
      <${SectionHead} eyebrow="Listen — 04" title=${[html`Hear the`, html`<em>words</em>`]} num="Spotify · YouTube" />
      <div className="listen__grid">
        <${Reveal} className="platform">
          <div className="platform__head">
            <div className="platform__name"><${Icon.spotify} /> Spotify</div>
            <a className="btn" href=${LINKS.spotify} target="_blank" rel="noopener">Follow <${Icon.arrow} /></a>
          </div>
          <div className="platform__embed">
            <iframe
              title="Lasitha Jayaneththi Arachchige on Spotify"
              src=${LINKS.spotifyEmbed}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
          </div>
          <span className="platform__handle">Artist profile · Stream the catalogue</span>
        <//>

        <${Reveal} className="platform" delay=${0.12}>
          <div className="platform__head">
            <div className="platform__name"><${Icon.youtube} /> YouTube</div>
            <a className="btn" href=${LINKS.youtube + "?sub_confirmation=1"} target="_blank" rel="noopener">Subscribe <${Icon.arrow} /></a>
          </div>
          <a className="yt-card" href=${LINKS.youtube} target="_blank" rel="noopener" data-cursor="Watch">
            <img src=${PHOTOS[0]} alt="" loading="lazy" />
            <span className="yt-card__play">
              <${motion.span} className="yt-card__ring" animate=${{ scale: [1, 1.35], opacity: [0.8, 0] }} transition=${{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
              <${Icon.play} />
            </span>
            <span className="yt-card__text">
              <strong>Official channel</strong>
              <span>@Lasitha_Jayaneththi_Arachchige</span>
            </span>
          </a>
          <span className="platform__handle">Lyric videos, releases & behind the words</span>
        <//>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------- collaborators */
function Collaborators() {
  return html`<section className="section collabs" id="collaborations">
    <div className="container">
      <${SectionHead}
        eyebrow="Collaborations — 05"
        title=${[html`Artists`, html`<em>worked with</em>`]}
      >
        <${Reveal} className="collabs__sub" delay=${0.2}>
          Composers, producers & vocalists who brought Lasitha's lyrics to life.
        <//>
      <//>
      <div className="collab__grid">
        ${COLLABORATORS.map((c, i) => html`<${motion.a}
          key=${c.name}
          href=${c.url}
          target="_blank"
          rel="noopener"
          className="collab-card"
          data-cursor="Listen"
          initial=${{ opacity: 0, y: 24 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, margin: "0px 0px -8% 0px" }}
          transition=${{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
          whileHover=${{ y: -6 }}
        >
          <div className="collab-card__top">
            <span className="collab-card__avatar" aria-hidden="true">${c.initials}</span>
            <span className="collab-card__role">${c.role}</span>
            <span className="collab-card__arrow"><${Icon.arrow} /></span>
          </div>
          <div className="collab-card__body">
            <h3 className="collab-card__name">${c.name}</h3>
            <p className="collab-card__work">${c.work}</p>
          </div>
        <//>`)}
      </div>
    </div>
  </section>`;
}

/* -------------------------------------------------------------- services */
function Services({ onSelect }) {
  const choose = (type) => {
    onSelect(type);
    scrollToId("contact");
  };

  return html`<section className="section services" id="services">
    <div className="container">
      <${SectionHead}
        eyebrow="Commissions & Services"
        title=${[html`Words for`, html`<em>every</em> stage`]}
      >
        <${Reveal} className="services__sub" delay=${0.2}>
          <span className="si">සෑම නිර්මාණයකටම ගැලපෙන ගීත පද රචනා.</span>
          <span>Available for artists, composers, filmmakers & brands.</span>
        <//>
      <//>

      <div className="services__grid">
        ${SERVICES.map((s, i) => html`<${motion.article}
          key=${s.title}
          className="service-card"
          initial=${{ opacity: 0, y: 28 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, amount: 0.15 }}
          transition=${{ duration: 0.85, ease: EASE, delay: i * 0.08 }}
          whileHover=${{ y: -6 }}
        >
          <div className="service-card__top">
            <span className="service-card__num">${String(i + 1).padStart(2, "0")}</span>
            <span className="service-card__si">${s.si}</span>
          </div>
          <h3 className="service-card__title">${s.title}</h3>
          <p className="service-card__text">${s.text}</p>
          <div className="service-card__tags">
            ${s.tags.map((t) => html`<span key=${t} className="service-card__tag">${t}</span>`)}
          </div>
          <button
            type="button"
            className="service-card__cta"
            onClick=${() => choose(s.projectType)}
          >
            Start this project <${Icon.arrow} />
          </button>
        <//>`)}
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------- contact */
const PROJECT_TYPES = [
  "Song lyrics",
  "Album / EP",
  "Film / Teledrama",
  "Ad jingle",
  "Devotional",
  "Other",
];

function Contact({ projectType, setProjectType }) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${projectType} enquiry — ${f.get("name")}`;
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nProject: ${projectType}\n\n${f.get("message")}`;
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(LINKS.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      });
    }
  };

  const socials = [
    { href: LINKS.youtube, icon: Icon.youtube, label: "YouTube", handle: "@Lasitha_Jayaneththi_Arachchige" },
    { href: LINKS.spotify, icon: Icon.spotify, label: "Spotify", handle: "Artist Profile" },
    { href: LINKS.facebook, icon: Icon.facebook, label: "Facebook", handle: "Official Page" },
    { href: LINKS.instagram, icon: Icon.instagram, label: "Instagram", handle: "@lasitha_jayaneththi_arachchige" },
  ].filter((s) => s.href);

  return html`<section className="section contact" id="contact">
    <div className="container">
      <div className="contact__head">
        <div>
          <${Reveal} as="span" className="eyebrow" y=${16}>Contact — 06<//>
          <${Lines} as="h2" className="contact__title" lines=${[html`Let's write <em>your next</em> song.`]} />
          <${Reveal} as="p" className="contact__si" delay=${0.15}>
            ඔබේ ඊළඟ ගීතය අපි එකට ලියමු. Tell us about your melody, story, or project.
          <//>
        </div>
        <${Reveal} className="contact__status" delay=${0.2}>
          <span className="contact__dot" />
          Open for lyric commissions & collaborations
        <//>
      </div>

      <div className="contact__grid">
        <${Reveal} className="contact__card">
          <form className="cform" onSubmit=${submit}>
            <div className="cform__group">
              <span className="cform__label">What are we creating?</span>
              <div className="cform__pills" role="group" aria-label="Project type">
                ${PROJECT_TYPES.map((t) => html`<button
                  key=${t}
                  type="button"
                  className=${"cform__pill" + (projectType === t ? " is-active" : "")}
                  onClick=${() => setProjectType(t)}
                >${t}</button>`)}
              </div>
            </div>

            <div className="cform__row">
              <div className="cform__group">
                <label className="cform__label" htmlFor="name">Your name</label>
                <input className="cform__input" id="name" name="name" type="text" placeholder="e.g. Kasun Perera" required autoComplete="name" />
              </div>
              <div className="cform__group">
                <label className="cform__label" htmlFor="email">Email address</label>
                <input className="cform__input" id="email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
              </div>
            </div>

            <div className="cform__group">
              <label className="cform__label" htmlFor="message">About the song</label>
              <textarea className="cform__input cform__textarea" id="message" name="message" rows="4" placeholder="Share the mood, melody status, vocalist, or timeline..." required />
            </div>

            <div className="cform__actions">
              <button type="submit" className="btn btn--solid" data-cursor="Send">Send enquiry <${Icon.arrow} /></button>
              <span className="cform__hint">Opens your email app with your message ready.</span>
            </div>

            <${AnimatePresence}>
              ${sent && html`<${motion.div} className="cform__toast" initial=${{ opacity: 0, y: 8 }} animate=${{ opacity: 1, y: 0 }}>
                <${Icon.check} /> Your email app should open now. You can also copy the email address on the right.
              <//>`}
            <//>
          </form>
        <//>

        <div className="contact__side">
          <${Reveal} className="contact__box" delay=${0.1}>
            <span className="cbox__label">Direct Email</span>
            <a className="cbox__email" href=${"mailto:" + LINKS.email}>${LINKS.email}</a>
            <div className="cbox__row">
              <button type="button" className="cbox__copy" onClick=${copyEmail}>
                ${copied ? html`<${Icon.check} /> Copied` : html`<${Icon.copy} /> Copy email`}
              </button>
              <span className="cbox__loc">Based in Sri Lanka · Worldwide</span>
            </div>
            ${LINKS.phone && html`<a className="cbox__phone" href=${"tel:" + LINKS.phone.replace(/\s/g, "")}>${LINKS.phone}</a>`}
          <//>

          <${Reveal} className="contact__box" delay=${0.18}>
            <span className="cbox__label">Official Channels</span>
            <div className="csocials">
              ${socials.map((s) => html`<a key=${s.label} className="csocial" href=${s.href} target="_blank" rel="noopener">
                <span className="csocial__icon"><${s.icon} /></span>
                <span className="csocial__meta">
                  <strong>${s.label}</strong>
                  <small>${s.handle}</small>
                </span>
                <span className="csocial__arrow"><${Icon.arrow} /></span>
              </a>`)}
            </div>
          <//>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------------------------------------------------------------- footer */
function Footer() {
  const go = (id) => (e) => { e.preventDefault(); scrollToId(id); };
  return html`<footer className="footer">
    <div className="container">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__tag footer__tag--si">“${THEME.si}”</p>
          <p className="footer__tag-en">${THEME.en}</p>
        </div>
        <div className="footer__col">
          <h4>Navigate</h4>
          <ul>${NAV.map((l) => html`<li key=${l.id}><a href=${"#" + l.id} onClick=${go(l.id)}>${l.label}</a></li>`)}</ul>
        </div>
        <div className="footer__col">
          <h4>Listen</h4>
          <ul>
            <li><a href=${LINKS.spotify} target="_blank" rel="noopener">Spotify</a></li>
            <li><a href=${LINKS.youtube} target="_blank" rel="noopener">YouTube</a></li>
            <li><a href=${LINKS.appleMusic} target="_blank" rel="noopener">Apple Music</a></li>
            <li><a href=${LINKS.facebook} target="_blank" rel="noopener">Facebook</a></li>
            <li><a href=${LINKS.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a href=${LINKS.imdb} target="_blank" rel="noopener">IMDb</a></li>
            <li><a href=${"mailto:" + LINKS.email}>Email</a></li>
          </ul>
        </div>
      </div>
      <${Reveal} className="footer__giant" y=${24} aria-hidden="true">
        Lasitha <em>Jayaneththi</em>
      <//>
      <div className="footer__bottom">
        <span>© ${new Date().getFullYear()} Lasitha Jayaneththi Arachchige. All rights reserved.</span>
        <span className="si">ගීත පද රචක · Sri Lanka</span>
        <a href="#top" className="to-top" onClick=${go("top")}>Back to top <${Icon.up} /></a>
      </div>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------------- app */
function App() {
  const [loading, setLoading] = useState(true);
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    document.body.classList.toggle("is-loading", loading);
    if (!loading) startLenis();
  }, [loading]);

  return html`
    <div className="grain" aria-hidden="true" />
    ${FINE_POINTER && html`<${Cursor} />`}
    <${motion.div} className="progress" style=${{ scaleX: progress }} />
    <${AnimatePresence}>${loading && html`<${Preloader} key="pre" onDone=${() => setLoading(false)} />`}<//>
    <${Nav} ready=${!loading} />
    <main>
      <${Hero} ready=${!loading} />
      <${Marquee} items=${MARQUEE} />
      <${Award} />
      <${About} />
      <${Works} />
      <${Manifesto} />
      <${Process} />
      <${Studio} />
      <${Listen} />
      <${Collaborators} />
      <${Services} onSelect=${setProjectType} />
      <${Contact} projectType=${projectType} setProjectType=${setProjectType} />
    </main>
    <${Footer} />
  `;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
