import { Check } from "@phosphor-icons/react";
import { company } from "../data/company.js";
import { STORY, VISION, MISSION, VALUES, DIFFERENCE, TEAM } from "../data/more.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import Copy from "../components/ui/Copy.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import PathBand from "../components/ui/PathBand.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";

// Hover spotlight: the glow inside a box follows the pointer (position written as CSS variables).
function spotlight(e) {
  const box = e.target.closest?.(".card");
  if (!box) return;
  const r = box.getBoundingClientRect();
  box.style.setProperty("--mx", `${e.clientX - r.left}px`);
  box.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function About() {
  usePageMeta("Who We Are | DPDP Edge, an initiative of Finbridge & MATAYO", "Privacy law, governance and cyber security together: the team that helps organisations protect personal data and prove it.", true);
  return (
    <main id="main" className="about" onPointerMove={spotlight}>
      <PageHero title="Guardians of data. Architects of trust."
        lead="DPDP Edge brings privacy law, governance and cyber security together to help organisations everywhere protect personal data, use it responsibly and prove it with confidence." />

      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHead title="Born from a simple question." />
            <Reveal as="blockquote" className="pull-quote">We don't just help you comply. We help you become worthy of the data you hold.</Reveal>
          </div>
          <div className="prose">
            {STORY.map((p, i) => <Reveal as="p" key={i} i={i}>{p}</Reveal>)}
            <Reveal as="p" className="prose__note" i={2}>An initiative of <a href={company.finbridgeUrl} target="_blank" rel="noopener noreferrer"><strong>Finbridge</strong><span className="sr-only"> (opens in a new tab)</span></a> &amp; <a href={company.matayoUrl} target="_blank" rel="noopener noreferrer"><strong>MATAYO</strong><span className="sr-only"> (opens in a new tab)</span></a>.</Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap vm">
          <Reveal className="card vm__card">
            <h2 className="h3">A world where data is handled with dignity.</h2>
            <p>{VISION}</p>
          </Reveal>
          <Reveal className="card vm__card" i={1}>
            <h2 className="h3">Protect it. Govern it. Prove it.</h2>
            <ul className="ticks">{MISSION.map(m => <li key={m}><Icon icon={Check} weight="bold" /><span>{m}</span></li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="The code we live by." />
          <div className="values">
            {VALUES.map((v, i) => (
              <Reveal key={v.name} className="card value" i={i % 3}>
                <Icon icon={v.icon} className="card__icon" />
                <h3>{v.name}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap split">
          <SectionHead title="The Edge advantage." />
          <ol className="why-list why-list--stack">
            {DIFFERENCE.map(([t, d], i) => (
              <Reveal as="li" key={t} i={i}>
                <span className="why-list__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3><p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <PathBand title="Illuminate. Architect. Activate. Validate. Sustain. Prove." lead="Our approach, in six stages and sixteen steps." />

      <section className="section" id="team">
        <div className="wrap">
          <SectionHead title="The minds behind the Edge." lead="One leader from each side of the collaboration: Finbridge brings the law and audit, MATAYO brings the security and technology." />
          <div className="team team--duo">
            {TEAM.map((m, i) => (
              <Reveal as="article" key={m.name} className="card member" i={i}>
                <img className="member__photo" src={m.photo} alt={`Portrait of ${m.name}`} width="160" height="160" loading="lazy" />
                <p className="member__org">{m.org}</p>
                <h3>{m.name}</h3>
                <p className="member__role">{m.role}</p>
                <p className="member__creds">{m.creds}</p>
                <p>{m.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
