import { useEffect, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { STAGES, STEPS, DURATIONS } from "../data/path.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import Button from "../components/ui/Button.jsx";
import Expandable from "../components/ui/Expandable.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";

const pad = n => String(n).padStart(2, "0");

// The highest step whose card has scrolled past the middle of the screen. Re-renders only when that number changes.
function useSwitchedOn() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const line = window.innerHeight * 0.65;
      const cards = [...document.querySelectorAll("[data-step]")];
      let n = 0;
      cards.forEach(c => { if (c.getBoundingClientRect().top < line) n = Math.max(n, +c.dataset.step); });
      // once the last step is fully in view, everything is on (it may never reach the line near the page end)
      if (cards.length && cards.at(-1).getBoundingClientRect().bottom < window.innerHeight * 0.9) n = cards.length;
      setOn(n);
    };
    // rAF-throttled: at most one check per frame, however fast scroll events arrive
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return on;
}

// The switchboard: 16 toggles in six stage rows. Each flips on as its step is reached; clicking one jumps to that step.
function Switchboard({ on }) {
  const jump = n => document.getElementById(`step-${n}`)?.scrollIntoView({ block: "center" });
  const done = on === STEPS.length;
  return (
    <aside className={`board__panel${done ? " is-done" : ""}`} aria-label="Progress through the 16 steps">
      <div className="board__meter">
        <p><strong>{on}</strong> of {STEPS.length} switched on</p>
        <div className="board__bar" aria-hidden="true"><span style={{ transform: `scaleX(${on / STEPS.length})` }} /></div>
      </div>
      <ol className="board__stages">
        {STAGES.map((st, i) => {
          const steps = STEPS.filter(s => s.stage === st.id);
          const lit = steps.every(s => s.n <= on);
          return (
            <li key={st.id} className={`board__stage${lit ? " is-on" : ""}`}>
              <p className="board__stage-name"><span>{pad(i + 1)}</span> {st.name} <small>{st.plan}</small></p>
              <div className="board__toggles">
                {steps.map(s => (
                  <button key={s.n} type="button" className={`sw${s.n <= on ? " is-on" : ""}${s.n === on ? " is-current" : ""}`}
                    aria-label={`Step ${s.n}: ${s.title}${s.n <= on ? " (switched on)" : ""}`} onClick={() => jump(s.n)}>
                    <span className="sw__track"><span className="sw__knob" /></span>
                    <span className="sw__n">{pad(s.n)}</span>
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="board__finish" aria-live="polite">{done ? <>Privacy, <em>switched on.</em></> : "Scroll to switch on each step."}</p>
    </aside>
  );
}

function StepCard({ s }) {
  return (
    <div className="board__step" id={`step-${s.n}`} data-step={s.n}>
      <Expandable meta={`Step ${pad(s.n)}`} title={s.title} hook={s.hook}>
        <p className="step__objective"><strong>Objective:</strong> {s.objective}</p>
        <ul className="step__actions">{s.actions.map(a => <li key={a}>{a}</li>)}</ul>
        <dl className="step__facts">
          <div><dt>Who's involved</dt><dd>{s.who}</dd></div>
          <div><dt>Deliverable</dt><dd className="step__deliverable">{s.deliverable}</dd></div>
        </dl>
      </Expandable>
    </div>
  );
}

export default function PrivacyPath() {
  usePageMeta("The Edge Privacy Path | How We Implement DPDP", "Sixteen steps in six stages, each mapped to the DPDP Act and Rules, from hidden data to audit-ready.");
  const on = useSwitchedOn();

  return (
    <main id="main">
      <PageHero title="From hidden data to audit-ready."
        lead="Sixteen precise steps. Six decisive stages. One accountable team. Each step is mapped to the DPDP Act and Rules, so nothing is missed and everything is provable.">
        <Button to="/contact?interest=DPDP&topic=discovery" icon={ArrowRight}>Book a Data Discovery Assessment</Button>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <Reveal as="blockquote" className="signature">“Privacy doesn't begin with a policy. It begins with knowing your data.”</Reveal>
          <p className="path__hint">Scroll to switch on each step. Select a step to see its actions, law link and deliverable.</p>
          <div className="board">
            <Switchboard on={on} />
            <div className="board__steps">
              {STAGES.map((st, i) => (
                <section key={st.id} id={st.id} className="board__group" aria-labelledby={`${st.id}-h`}>
                  <header className="board__group-head">
                    <p className="stage-mark__n">Stage {pad(i + 1)} · {st.plan}</p>
                    <h2 id={`${st.id}-h`}>{st.name}</h2>
                    <p>{st.hook}</p>
                  </header>
                  {STEPS.filter(s => s.stage === st.id).map(s => <StepCard key={s.n} s={s} />)}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <SectionHead title="Indicative timeline" lead="Adjusted to your size and complexity after discovery." />
          <Reveal className="table-wrap">
            <table className="table">
              <thead><tr><th scope="col">Phase</th><th scope="col">Typical duration</th><th scope="col">Stages</th></tr></thead>
              <tbody>{DURATIONS.map(([p, d, s]) => <tr key={p}><td>{p}</td><td className="table__num">{d}</td><td>{s}</td></tr>)}</tbody>
            </table>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
