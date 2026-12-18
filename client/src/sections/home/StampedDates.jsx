import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { URGENCY } from "../../data/site.js";
import { DEADLINE } from "../../data/company.js";
import { reduceMotion } from "../../lib/motion.js";
import { LogoMark } from "../../components/brand/Logo.jsx";

const TILT = [-3, 2.4, -1.6, 3.2]; // resting angle of each paper, so the pile looks hand-placed

// A rubber stamp: double border, rough ink edges (SVG displacement) and speckled gaps (noise mask).
function Stamp({ done, date }) {
  return (
    <svg className={`stamp ${done ? "stamp--red" : "stamp--blue"}`} viewBox="0 0 220 110" aria-hidden="true">
      <rect x="6" y="6" width="208" height="98" rx="12" className="stamp__outer" />
      <rect x="14" y="14" width="192" height="82" rx="7" className="stamp__inner" />
      <text x="110" y="58" className="stamp__big">{done ? "IN FORCE" : "EFFECTIVE"}</text>
      <text x="110" y="84" className="stamp__small">{date.toUpperCase()}</text>
    </svg>
  );
}

// Shared SVG filter for the stamps (defined once).
function InkFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="ink-rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="3" result="g" />
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.55" result="gaps" />
        <feComposite in="d" in2="gaps" operator="in" />
      </filter>
    </svg>
  );
}

// "The clock is already ticking": notices land on a pile one after another as you scroll, and each gets stamped.
// The paper's movement is tied to scroll (so it reverses smoothly); the stamp is a one-shot slam once a paper settles.
export default function StampedDates() {
  const section = useRef(null);
  const days = Math.max(0, Math.ceil((DEADLINE - Date.now()) / 864e5));

  useEffect(() => {
    if (reduceMotion) return;
    const el = section.current;
    const papers = [...el.querySelectorAll(".notice")];
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const t = progress * (papers.length + 0.4); // a little run-out after the last stamp
      papers.forEach((p, i) => {
        const local = Math.min(1, Math.max(0, t - i));
        const enter = Math.min(1, local * 1.45);
        p.style.setProperty("--e", (1 - (1 - enter) ** 3).toFixed(4)); // ease-out: the paper slows as it lands
        p.classList.toggle("is-stamped", local >= 0.72);
        p.classList.toggle("is-buried", t - i > 1.6); // papers further down the pile dim slightly
      });
    };
    // rAF-throttled: at most one paint per frame, however fast scroll events arrive
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className={`stamped${reduceMotion ? " stamped--static" : ""}`} ref={section} style={{ "--n": URGENCY.length }} aria-labelledby="stamped-title">
      <InkFilters />
      <div className="stamped__sticky">
        <div className="wrap stamped__inner">
          <div className="stamped__copy">
            <h2 className="h2" id="stamped-title">The clock is already ticking.</h2>
            <Link to="/readiness-check" className="text-link stamped__link">See where you stand <ArrowRight aria-hidden="true" /></Link>
          </div>
          <ol className="stamped__pile">
            {URGENCY.map((u, i) => {
              const done = new Date(`${u.date}T00:00:00+05:30`) <= Date.now();
              return (
                <li key={u.date} className={`notice${reduceMotion ? " is-stamped" : ""}`} style={{ "--tilt": `${TILT[i % TILT.length]}deg`, "--i": i, zIndex: i + 1 }}>
                  <div className="notice__paper">
                    <header className="notice__head">
                      <span>Notified milestone</span>
                      <span>No. DPDP/{String(i + 1).padStart(2, "0")}</span>
                    </header>
                    <p className="notice__act">Digital Personal Data Protection Act, 2023</p>
                    <time className="notice__date" dateTime={u.date}>{u.label}</time>
                    <h3 className="notice__title">{u.title}</h3>
                    {u.countdown && days > 0 && <p className="notice__count"><strong>{days}</strong> days to go</p>}
                    <div className="notice__rules" aria-hidden="true" />
                    <footer className="notice__foot">
                      <LogoMark className="notice__seal" />
                      <span>DPDP Edge · Compliance record</span>
                    </footer>
                    <div className="notice__stamp">
                      <Stamp done={done} date={u.label} />
                      <span className="sr-only">{done ? "In force" : "Takes effect on this date"}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
