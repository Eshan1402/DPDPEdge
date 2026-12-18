import { useEffect, useMemo, useRef, useState } from "react";
import { Warning, FilePdf, ArrowRight } from "@phosphor-icons/react";
import {
  LAW_DOCS, MEITY_UPDATES, ACT_IDEAS, LAW_TIMELINE, SPECIAL_DUTIES, RIGHTS, DUTIES, SAFEGUARDS,
  POLICIES, GLOBAL_LAWS, CYBER_RULES,
} from "../data/law.js";
import { HUB_REVIEWED } from "../data/company.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { useScrollSpy } from "../hooks/useScrollSpy.js";
import { useInView } from "../hooks/useInView.js";
import Button from "../components/ui/Button.jsx";
import DateCard from "../components/ui/DateCard.jsx";
import Expandable from "../components/ui/Expandable.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";

const PARTS = [["act", "The Act"], ["timeline", "Timeline"], ["obligations", "Obligations"], ["rights", "Rights"],
  ["safeguards", "Safety Measures"], ["policies", "Policies"], ["global", "Global & Cyber"]];

const Points = ({ items }) => <ul className="dot-list">{items.map(p => <li key={p}>{p}</li>)}</ul>;

// Seven concentric rings around the data core. The active ring glows; the list beside it carries the detail.
function Rings({ active, setActive }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <div className={`rings${inView ? " is-in" : ""}`} ref={ref}>
      <svg viewBox="0 0 360 360" aria-hidden="true">
        {[...SAFEGUARDS].map((_, i) => SAFEGUARDS.length - 1 - i).map(i => (
          <circle key={i} cx="180" cy="180" r={44 + i * 19} className={`rings__ring${i === active ? " is-on" : ""}`}
            style={{ "--d": i }} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} />
        ))}
        <circle cx="180" cy="180" r="34" className="rings__core" />
        <text x="180" y="176" className="rings__core-text">Data</text>
        <text x="180" y="194" className="rings__core-text">core</text>
      </svg>
      <p className="rings__label" aria-live="polite">Ring {active + 1} · {SAFEGUARDS[active].name}</p>
    </div>
  );
}


// The Act's key ideas as cards hanging from a rail. Each sways on its hook; hover or keyboard focus flips it to the
// definition. Touch screens have no hover, so a tap flips it instead (is-flipped only applies when hover is unavailable).
function IdeaRack() {
  const [flipped, setFlipped] = useState(null);
  return (
    <div className="rack">
      <div className="rack__inner">
        <span className="rack__rail" aria-hidden="true" />
        <ul className="rack__items">
          {ACT_IDEAS.map(([t, d], i) => (
            <li key={t} className="hanger" style={{ "--i": i }}>
              <span className="hanger__hook" aria-hidden="true" />
              <button type="button" className={`tag${flipped === i ? " is-flipped" : ""}`} onClick={() => setFlipped(f => (f === i ? null : i))}>
                <span className="tag__face tag__front">
                  <span className="tag__hole" aria-hidden="true" />
                  <span className="tag__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tag__t">{t}</span>
                  <span className="tag__hint" aria-hidden="true">Hover to read</span>
                </span>
                <span className="tag__face tag__back">
                  <span className="tag__hole" aria-hidden="true" />
                  <span className="tag__t tag__t--small" aria-hidden="true">{t}</span>
                  <span className="tag__d">{d}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const pad = n => String(n).padStart(2, "0");

// The timeline as a dial: the section pins while you scroll, the ring turns one notch per milestone, and the
// milestone at 3 o'clock is shown large. Scroll position drives --p directly, so the turn is as smooth as the scroll.
// The ring is decoration; the ordered list (screen readers) carries every milestone.
function Dial({ items }) {
  const track = useRef(null);
  const dial = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = track.current.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / run)) * (items.length - 1);
      dial.current.style.setProperty("--p", p.toFixed(3));
      setActive(Math.round(p));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [items.length]);
  const cur = items[active];
  return (
    <div className="dial-track" ref={track} style={{ "--n": items.length }}>
      <ol className="sr-only">{items.map(t => <li key={t.date}>{t.label}: {t.title}</li>)}</ol>
      <div className="dial-sticky" aria-hidden="true">
        <div className="dial" ref={dial} style={{ "--p": 0 }}>
          <div className="dial__ring">
            <span className="dial__circle" />
            {items.map((t, k) => (
              <span key={t.date} className={`dial__item${k === active ? " is-active" : ""}${k < active ? " is-done" : ""}`} style={{ "--k": k }}>
                <span className="dial__dot" />
                <span className="dial__num">{pad(k + 1)}</span>
              </span>
            ))}
          </div>
          <div className="dial__panel" key={active}>
            <span className="dial__big">{pad(active + 1)}</span>
            <DateCard item={cur} />
          </div>
          <p className="dial__hint">{pad(active + 1)} / {pad(items.length)} · Scroll to turn</p>
        </div>
      </div>
    </div>
  );
}

export default function LawHub() {
  usePageMeta("DPDP Law Hub | The Act, Rules, Rights and Safeguards", "India's DPDP Act, the DPDP Rules and major privacy and cyber laws, explained in plain words: obligations, rights, safeguards and policies.", true);
  const ids = useMemo(() => PARTS.map(p => p[0]), []);
  const active = useScrollSpy(ids);
  const [ring, setRing] = useState(0);

  return (
    <main id="main">
      <PageHero title="The privacy rulebook, decoded."
        lead="India's DPDP Act, the DPDP Rules and the world's major privacy and cyber laws, explained in plain words and kept up to date." />

      <nav className="jump jump--sticky wrap" aria-label="Law Hub sections">
        {PARTS.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>)}
      </nav>

      <section className="section" id="act">
        <div className="wrap">
          <SectionHead title="Nine chapters. One new standard of trust."
            lead="The Digital Personal Data Protection Act, 2023 governs how digital personal data is collected and processed in India, and applies to processing outside India when it relates to offering goods or services to people in India." />
          <IdeaRack />
          <div className="docs">
            {LAW_DOCS.map(d => (
              <div key={d.title} className="doc">
                <Icon icon={FilePdf} />
                <div><strong>{d.title}</strong><small>{d.note}</small></div>
                {d.href ? <a href={d.href} className="text-link" target="_blank" rel="noopener noreferrer">Read the PDF<span className="sr-only"> (opens in a new tab)</span></a> : <span className="todo">[Add PDF]</span>}
              </div>
            ))}
          </div>
          <p className="docs__more"><a href={MEITY_UPDATES} className="text-link" target="_blank" rel="noopener noreferrer">Latest official updates on the DPDP Rules, from MeitY<span className="sr-only"> (opens in a new tab)</span></a></p>
        </div>
      </section>


      <section className="section" id="timeline">
        <div className="wrap narrow">
          <SectionHead center title="The road to full compliance." />
        </div>
        <Dial items={LAW_TIMELINE} />
      </section>

      <section className="section section--alt" id="obligations">
        <div className="wrap">
          <SectionHead title="Hold data? Hold yourself accountable." lead="“Responsibility doesn't transfer with the data.”" />
          <div className="xp-list">
            {SPECIAL_DUTIES.map(d => <Expandable key={d.title} title={d.title}><Points items={d.points} /></Expandable>)}
          </div>
        </div>
      </section>

      <section className="section" id="rights">
        <div className="wrap">
          <SectionHead title="Your data. Your say." lead="A right that's hard to use is a right denied. Select a right to see what it means, and what a business must do." />
          <div className="xp-grid">
            {RIGHTS.map(r => (
              <Expandable key={r.title} title={r.title} hook={r.hook}>
                <Points items={r.points} />
                <p className="must"><strong>Business must:</strong> {r.must}</p>
              </Expandable>
            ))}
          </div>
          <Reveal className="callout">
            <p><strong>Duties of Data Principals.</strong> Rights come with responsibility: {DUTIES.join("; ").toLowerCase()}. Penalty for breach of duties: up to ₹10,000.</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt" id="safeguards">
        <div className="wrap">
          <SectionHead title="Layer upon layer of protection."
            lead="The law requires reasonable security safeguards. Failing to take them carries the Act's highest penalty, up to ₹250 crore." />
          <div className="safeguards">
            <Rings active={ring} setActive={setRing} />
            <div className="xp-list">
              {SAFEGUARDS.map((s, i) => (
                <Expandable key={s.name} meta={`Ring ${i + 1}`} title={s.name} hook={s.hook} open={ring === i} onToggle={o => o && setRing(i)}>
                  <p>{s.rule}</p>
                  <p className="must"><strong>In practice:</strong></p>
                  <Points items={s.practice} />
                </Expandable>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="section section--alt" id="policies">
        <div className="wrap">
          <SectionHead title="The paperwork that protects." />
          <Reveal as="ul" className="policy-grid">{POLICIES.map(p => <li key={p}>{p}</li>)}</Reveal>
          <Reveal className="section-link"><Button to="/contact?interest=DPDP&topic=policies" variant="outline" icon={ArrowRight}>Have the full suite drafted</Button></Reveal>
        </div>
      </section>

      <section className="section" id="global">
        <div className="wrap two-col">
          <div>
            <SectionHead title="One world, many rulebooks." />
            <div className="xp-list">{GLOBAL_LAWS.map(([t, d]) => <Expandable key={t} title={t}><p>{d}</p></Expandable>)}</div>
          </div>
          <div>
            <SectionHead title="Where privacy meets security law." />
            <div className="xp-list">{CYBER_RULES.map(([t, d]) => <Expandable key={t} title={t}><p>{d}</p></Expandable>)}</div>
          </div>
        </div>
      </section>


      <div className="wrap">
        <p className="disclaimer"><Icon icon={Warning} /> <span>General summary for awareness, not legal advice. Refer to the Act and Rules, or speak to us, for advice on your situation.{HUB_REVIEWED && <> Last reviewed: {HUB_REVIEWED}.</>}</span></p>
      </div>
    </main>
  );
}
