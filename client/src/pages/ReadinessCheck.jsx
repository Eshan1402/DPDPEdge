import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, ShieldCheck } from "@phosphor-icons/react";
import { ANSWERS, QUESTIONS, MAX_SCORE, scoreReadiness } from "../data/readiness.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { sendEnquiry } from "../lib/api.js";
import { LogoMark } from "../components/brand/Logo.jsx";
import Button from "../components/ui/Button.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import { useForm, Field, Check, ConsentText, Honeypot, FormFailure, FormSuccess, EMAIL } from "../components/forms/fields.jsx";

function Quiz({ onDone }) {
  const [idx, setIdx] = useState(0);
  // The chosen label per question, so each radio keeps its own state.
  const [picked, setPicked] = useState(() => QUESTIONS.map(() => null));
  const headingRef = useRef(null);
  const q = QUESTIONS[idx];
  const last = idx === QUESTIONS.length - 1;

  useEffect(() => { headingRef.current?.focus(); }, [idx]); // focus follows each new question

  const choose = label => setPicked(p => p.map((x, i) => (i === idx ? label : x)));
  const next = () => (last ? onDone(picked.map(l => ANSWERS.find(a => a.label === l).value)) : setIdx(i => i + 1));

  return (
    <div className="quiz-card">
      <div className="quiz-card__progress">
        <p>{q.group} · Question {idx + 1} of {QUESTIONS.length}</p>
        <div className="progress" role="progressbar" aria-label="Readiness Check progress" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={idx + 1}>
          <span style={{ width: `${((idx + 1) / QUESTIONS.length) * 100}%` }} />
        </div>
      </div>
      <fieldset className="quiz-card__q">
        <legend><h2 ref={headingRef} tabIndex={-1}>{q.q}</h2></legend>
        {q.help && <p className="field__help">{q.help}</p>}
        <div className="choices choices--3">
          {ANSWERS.map(a => (
            <label key={a.label} className={`choice${picked[idx] === a.label ? " is-on" : ""}`}>
              <input type="radio" name={`q${idx}`} checked={picked[idx] === a.label} onChange={() => choose(a.label)} />
              <span>{a.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="quiz-card__nav">
        <Button variant="ghost" onClick={() => setIdx(i => i - 1)} disabled={idx === 0}><ArrowLeft aria-hidden="true" /> Back</Button>
        <Button onClick={next} disabled={picked[idx] === null} icon={ArrowRight}>{last ? "See my results" : "Next"}</Button>
      </div>
    </div>
  );
}

function ReviewForm({ result }) {
  const f = useForm({ name: "", email: "", organisation: "", consent: false, website: "" });
  const validate = v => {
    const e = {};
    if (!v.name.trim()) e.name = "Please enter your name.";
    if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid work email address.";
    if (!v.organisation.trim()) e.organisation = "Please enter your company.";
    if (!v.consent) e.consent = "Please tick the box so we can arrange your review.";
    return e;
  };
  const send = v => sendEnquiry({ ...v, kind: "readiness", readiness: { score: result.score, band: result.band.name, gaps: result.gaps } });

  if (f.status === "sent") return <FormSuccess>Got it. One of our experts will reach out within one business day to arrange your review.</FormSuccess>;
  return (
    <form className="form" onSubmit={e => f.submit(e, validate, send)} noValidate>
      <Field id="name" label="Full name" required error={f.errors.name}><input value={f.values.name} onChange={f.set("name")} autoComplete="name" maxLength={120} {...f.aria("name")} /></Field>
      <Field id="email" label="Work email" required error={f.errors.email}><input type="email" value={f.values.email} onChange={f.set("email")} autoComplete="email" maxLength={254} {...f.aria("email")} /></Field>
      <Field id="organisation" label="Company" required error={f.errors.organisation} full><input value={f.values.organisation} onChange={f.set("organisation")} autoComplete="organization" maxLength={160} {...f.aria("organisation")} /></Field>
      <Honeypot value={f.values.website} onChange={f.set("website")} />
      <Check id="consent" checked={f.values.consent} onChange={f.set("consent")} error={f.errors.consent} aria={f.aria("consent")}>
        <ConsentText purpose="arrange a review of my Readiness Check results (my score, band and top three gaps are shared with you; my individual answers are not)" />
      </Check>
      <Button type="submit" className="field--full" disabled={f.status === "sending"} icon={ArrowRight}>{f.status === "sending" ? "Sending..." : "Book a free 30-minute review"}</Button>
      <FormFailure status={f.status} failure={f.failure} />
    </form>
  );
}

// Semicircle gauge: the needle swings from -90deg (0) to +90deg (24).
function Gauge({ score }) {
  const [shown, setShown] = useState(0);
  useEffect(() => { const t = requestAnimationFrame(() => setShown(score)); return () => cancelAnimationFrame(t); }, [score]);
  return (
    <div className="gauge">
      <svg viewBox="0 0 200 116" aria-hidden="true">
        <path d="M20 100 A80 80 0 0 1 180 100" className="gauge__track" />
        <path d="M20 100 A80 80 0 0 1 180 100" className="gauge__fill" pathLength="1" style={{ strokeDashoffset: 1 - shown / MAX_SCORE }} />
        <g className="gauge__needle" style={{ transform: `rotate(${(shown / MAX_SCORE) * 180 - 90}deg)` }}>
          <line x1="100" y1="100" x2="100" y2="34" /><circle cx="100" cy="100" r="7" />
        </g>
      </svg>
      <p><strong>{score}</strong> / {MAX_SCORE}</p>
    </div>
  );
}

function Results({ answers, onRestart }) {
  const result = scoreReadiness(answers);
  return (
    <div className="results">
      <div className="results__summary card">
        <Gauge score={result.score} />
        <div>
          <p className="results__band"><LogoMark className="results__mark" on={result.band.on} /> {result.band.name}</p>
          <p className="lead">{result.band.message}</p>
        </div>
      </div>
      {result.gaps.length > 0 && (
        <div className="results__gaps">
          <h2 className="h3">Your three biggest gaps</h2>
          <ol>{result.gaps.map(g => <li key={g}><strong>{QUESTIONS[g].q}</strong><span>{QUESTIONS[g].gap}</span></li>)}</ol>
        </div>
      )}
      <div className="results__review card">
        <h2 className="h3">Book a free 30-minute review of your results</h2>
        <p className="muted-note">We only ask for your details now, to arrange the call. Your individual answers stay in your browser.</p>
        <ReviewForm result={result} />
      </div>
      <p className="muted-note">This check is indicative only and is not legal advice or an audit opinion.</p>
      <Button variant="ghost" onClick={onRestart}><ArrowCounterClockwise aria-hidden="true" /> Retake the check</Button>
    </div>
  );
}

export default function ReadinessCheck() {
  usePageMeta("Free DPDP Readiness Check | DPDP Edge", "Twelve quick questions. Two minutes. An instant view of where you stand on privacy, governance and security.", true);
  const [phase, setPhase] = useState("intro");
  const [answers, setAnswers] = useState(null);
  const topRef = useRef(null);
  const go = p => { setPhase(p); topRef.current?.scrollIntoView({ block: "start" }); };

  return (
    <main id="main">
      <PageHero title="How switched-on is your privacy?"
        lead="Twelve quick questions. Two minutes. An instant view of where you stand on privacy, governance and security." />
      <section className="section section--tight" ref={topRef}>
        <div className="wrap quiz-wrap">
          {phase === "intro" && (
            <div className="quiz-card quiz-card--intro">
              <Icon icon={ShieldCheck} className="card__icon" />
              <h2 className="h3">Before you start</h2>
              <ul className="ticks">
                <li>Answer each question with Yes, Partly or No: six on privacy, three on governance, three on security.</li>
                <li>We don't ask for any personal data in the check. Your answers stay in your browser.</li>
                <li>At the end, you can book a free review of your results if you want one.</li>
              </ul>
              <Button onClick={() => go("quiz")} icon={ArrowRight}>Start the check</Button>
            </div>
          )}
          {phase === "quiz" && <Quiz onDone={a => { setAnswers(a); go("result"); }} />}
          {phase === "result" && <Results answers={answers} onRestart={() => go("quiz")} />}
        </div>
      </section>
    </main>
  );
}
