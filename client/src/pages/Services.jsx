import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { reduceMotion } from "../lib/motion.js";
import { Plus, ArrowRight, Check } from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
import { PILLARS, STARTERS, MODELS, SECTORS, SERVICE_FAQS } from "../data/services.js";
import { STACK_LINE, HEALTH_CHECK } from "../data/site.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { useScrollSpy } from "../hooks/useScrollSpy.js";
import Button from "../components/ui/Button.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import PathBand from "../components/ui/PathBand.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";

const pad = n => String(n).padStart(2, "0");

// One pillar: its pitch on the left, and a service explorer on the right. Hovering, focusing or tapping a
// service shows its detail; GSAP staggers the list in on scroll and cross-fades the detail on each change.
function Pillar({ p, active, choose }) {
  const ref = useRef(null);
  const detail = useRef(null);
  const cur = p.subs.find(sub => sub[0] === active) ?? p.subs[0];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from([".pillar__n", ".pillar__head h2", ".pillar__quote"], {
        y: 24, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
      const items = gsap.utils.toArray(".svc-item", ref.current);
      gsap.set(items, { opacity: 0, x: -20 });
      ScrollTrigger.batch(items, {
        start: "top 90%", once: true,
        onEnter: batch => gsap.to(batch, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", stagger: 0.06 }),
      });
    });
  }, { scope: ref });

  // Cross-fade the detail panel whenever the selected service changes.
  useGSAP(() => {
    if (reduceMotion) return;
    gsap.fromTo(detail.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
  }, { dependencies: [cur[0]], scope: ref });

  return (
    <section className={`pillar tone-${p.tone}`} id={p.id} aria-labelledby={`${p.id}-h`} ref={ref}>
      <div className="wrap pillar__grid">
        <div className="pillar__head">
          <p className="pillar__n"><Icon icon={p.icon} /> Pillar {p.n} · {p.pillar}</p>
          <h2 className="h2" id={`${p.id}-h`}>{p.title}</h2>
          <blockquote className="pillar__quote">{p.quote}</blockquote>
          <p className="lead">{p.intro}</p>
          <dl className="pillar__facts">
            <dt>What you receive</dt>
            <dd><ul className="tags">{p.receive.map(r => <li key={r}>{r}</li>)}</ul></dd>
            <dt>Best for</dt><dd>{p.bestFor}</dd>
          </dl>
          <Button to={`/contact?interest=${encodeURIComponent(p.interest)}`} icon={ArrowRight}>{p.cta}</Button>
        </div>
        <div className="svc-explorer">
          <ol className="svc-list" aria-label={`${p.pillar} services`}>
            {p.subs.map(([name], i) => (
              <li key={name} className="svc-item">
                <button type="button" className="svc-item__btn" aria-pressed={name === cur[0]} aria-controls={`${p.id}-detail`}
                  onMouseEnter={() => choose(p.id, name)} onFocus={() => choose(p.id, name)} onClick={() => choose(p.id, name)}>
                  <span className="svc-item__n">{pad(i + 1)}</span>
                  <span>{name}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="svc-detail" id={`${p.id}-detail`} ref={detail} aria-live="polite">
            <p className="svc-detail__hook">{cur[1]}</p>
            <h3>{cur[0]}</h3>
            <p>{cur[2]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  usePageMeta("Privacy, GRC & Cyber Security Services | DPDP Edge", "End-to-end DPDP Act, GDPR and global privacy compliance, GRC frameworks, cyber security, AI governance and independent audits, delivered by one accountable team.", true);
  const ids = useMemo(() => PILLARS.map(p => p.id), []);
  const active = useScrollSpy(ids);
  const strip = useRef(null);
  // The strip scrolls sideways on narrower screens: bring the active pillar into view within it (the page doesn't move).
  useEffect(() => {
    const el = strip.current?.querySelector('[aria-current="true"]');
    if (el) strip.current.scrollTo({ left: el.offsetLeft - (strip.current.clientWidth - el.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }, [active]);
  const [selected, setSelected] = useState({}); // pillar id -> chosen service name
  const choose = (pillar, service) => setSelected(s => (s[pillar] === service ? s : { ...s, [pillar]: service }));
  const [starter, setStarter] = useState(null);

  // A starting-point chip opens the suggested service and scrolls its pillar into view.
  const pick = (i, [, pillar, service]) => {
    setStarter(i);
    choose(pillar, service);
    document.getElementById(pillar)?.scrollIntoView({ block: "start" });
  };

  return (
    <main id="main">
      <PageHero title="Trust, engineered. Privacy, switched on."
        lead="Privacy law, governance and cyber security, brought together under one accountable team. From India's DPDP Act to GDPR and beyond, we plan, build, test and prove the programme that keeps your data, your business and your reputation safe.">
        <Button to={HEALTH_CHECK} icon={ArrowRight}>Book a Privacy & Cyber Health Check</Button>
        <Button to="/readiness-check" variant="outline">Take the free Readiness Check</Button>
      </PageHero>

      <section className="section section--tight">
        <div className="wrap narrow center">
          <Reveal as="blockquote" className="signature">“Every byte is a promise. We help you keep it.”</Reveal>
          <Reveal as="p" className="lead lead--center" i={1}>In the AI era, regulators, customers and investors ask one question: can you account for every piece of personal data you touch? We bring privacy law, governance, risk, compliance and cyber security onto one integrated programme, so nothing falls between the gaps of separate advisors.</Reveal>
        </div>
      </section>

      <nav className="pillar-nav" aria-label="Service pillars">
        <div className="wrap pillar-nav__inner" ref={strip}>
          {PILLARS.map(p => (
            <a key={p.id} href={`#${p.id}`} aria-current={active === p.id ? "true" : undefined} className={`tone-${p.tone}`}>
              <span aria-hidden="true">{p.n}</span> {p.pillar}
            </a>
          ))}
        </div>
      </nav>

      <section className="section section--tight">
        <div className="wrap">
          <SectionHead title="Where are you on the journey?" lead="Pick the line that sounds like you. We'll show you where to begin." />
          <div className="starters">
            {STARTERS.map((s, i) => (
              <button key={s[0]} type="button" className={`starter${starter === i ? " is-on" : ""}`} aria-pressed={starter === i} onClick={() => pick(i, s)}>
                <span>“{s[0]}”</span>
                <small>Start with: {s[2]}</small>
              </button>
            ))}
          </div>
          <p className="stack__line">{STACK_LINE}</p>
        </div>
      </section>

      {PILLARS.map(p => <Pillar key={p.id} p={p} active={selected[p.id]} choose={choose} />)}

      <section className="section">
        <div className="wrap">
          <SectionHead title="Three ways to work with us." lead="Start small, build fully, or stay protected. Most clients do all three." />
          <div className="models">
            {MODELS.map((m, i) => (
              <Reveal key={m.name} className={`card model${i === 1 ? " model--featured" : ""}`} i={i}>
                <h3>{m.name}</h3>
                <p className="model__what">{m.tag}</p>
                <p>{m.what}</p>
                <p className="model__out"><Icon icon={Check} weight="bold" /> {m.outcome}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PathBand title="Sixteen precise steps. Six decisive stages." lead="From hidden data to audit-ready, switching on a new layer of trust at every step." />

      <section className="section" id="sectors">
        <div className="wrap">
          <SectionHead title="Every industry handles data differently. So do we." />
          <dl className="sector-grid">
            {SECTORS.map(([s, m], i) => (
              <Reveal key={s} className="sector" i={i % 2}><dt>{s}</dt><dd>{m}</dd></Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap split">
          <SectionHead title="Questions about our services" />
          <div className="faq">
            {SERVICE_FAQS.map(([q, a], i) => (
              <Reveal as="details" key={q} i={i % 3}>
                <summary>{q}<span className="faq__icon"><Icon icon={Plus} /></span></summary>
                <p>{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
