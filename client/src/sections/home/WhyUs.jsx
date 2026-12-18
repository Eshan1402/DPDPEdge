import { useEffect, useRef, useState } from "react";
import { WHY_US } from "../../data/site.js";

const pad = n => String(n).padStart(2, "0");
const LEAD = 0.45; // the scene starts this far in, so the first reason is already written when the section pins

// "Four reasons, one switch": the section pins while you scroll. A four-segment brand toggle fills one segment per
// reason and clicks fully on at the end; each reason's title rises in word by word, then lifts away for the next.
// Scroll writes one number per reason (--l, 0 to 1 through its slot) and CSS does the rest, so it runs both ways.
export default function WhyUs() {
  const track = useRef(null);
  const [p, setP] = useState(LEAD); // LEAD … WHY_US.length
  const n = WHY_US.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = track.current.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      setP(Math.min(n, Math.min(1, Math.max(0, -r.top / run)) * n + LEAD));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [n]);

  const active = Math.min(n - 1, Math.floor(p));
  const on = p >= n - 0.25;

  return (
    <section className="whyx" aria-labelledby="whyx-title">
      <div className="whyx__track" ref={track} style={{ "--n": n }}>
        <div className="whyx__stage" style={{ "--p": p.toFixed(3) }}>
          <div className="wrap whyx__grid">
            <div className="whyx__side">
              <h2 className="h2" id="whyx-title">Why leaders choose the Edge.</h2>
              <div className={`whyx__switch${on ? " is-on" : ""}`} aria-hidden="true">
                <div className="whyx__rail">
                  {WHY_US.map((w, k) => <span key={w.title} className={`whyx__seg${p >= k + 0.5 ? " is-lit" : ""}`} />)}
                  <span className="whyx__knob"><svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" /><path className="whyx__tick" d="m8.5 12.2 2.4 2.4 4.6-4.8" /></svg></span>
                </div>
                <p className="whyx__state"><span className="off">{pad(active + 1)} / {pad(n)}</span><span className="on">Switched on.</span></p>
              </div>
            </div>
            <ol className="whyx__reasons">
              {WHY_US.map((w, k) => (
                <li key={w.title} className={`whyx__reason${k === n - 1 ? " is-last" : ""}`}
                    style={{ "--l": Math.min(1, Math.max(0, p - k)).toFixed(3) }}>
                  <span className="whyx__ghost" aria-hidden="true">{pad(k + 1)}</span>
                  <h3 className="whyx__title">
                    {w.title.split(" ").map((word, i) => <span key={i} className="whyx__word" style={{ "--w": i }}><span>{word}</span></span>)}
                  </h3>
                  <p className="whyx__text">{w.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="whyx__progress" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
