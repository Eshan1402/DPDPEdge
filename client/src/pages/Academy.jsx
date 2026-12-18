import { ArrowRight, Users } from "@phosphor-icons/react";
import { TRACKS, WHY_LEARN } from "../data/more.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import Button from "../components/ui/Button.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";

// Passes tilt towards the pointer and a gold shimmer follows it (position written as CSS variables on the pass).
function tilt(e) {
  const pass = e.target.closest?.(".pass__body");
  if (!pass) return untilt(e);
  const r = pass.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  e.currentTarget.querySelectorAll(".pass__body.is-tilted").forEach(el => el !== pass && reset(el));
  pass.classList.add("is-tilted");
  pass.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  pass.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  pass.style.setProperty("--mx", `${x * 100}%`);
}
const reset = el => { el.classList.remove("is-tilted"); el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); };
const untilt = e => e.currentTarget.querySelectorAll(".pass__body.is-tilted").forEach(reset);

export default function Academy() {
  usePageMeta("Edge Academy | Privacy, GRC & Cyber Training", "Practical programmes in data protection, GRC, cyber security and AI accountability for leaders, teams and professionals.", true);
  return (
    <main id="main">
      <PageHero title="Learn privacy. Lead with it."
        lead="Practical programmes in data protection, GRC, cyber security and AI accountability, for leaders, teams and professionals who want to stay ahead.">
        <Button to="/contact?interest=Training" icon={ArrowRight}>Plan a programme</Button>
      </PageHero>

      <section className="section passes-section">
        <div className="wrap">
          <span className="passes__word" aria-hidden="true">Awareness</span>
          <SectionHead title="Firewalls stop machines. Awareness stops mistakes." />
          <div className="passes" onPointerMove={tilt} onPointerLeave={untilt}>
            {TRACKS.map(([name, tag, who, icon], i) => (
              <Reveal as="article" key={name} className={`pass${i === 0 ? " pass--featured" : ""}`} i={i % 4}>
                <div className="pass__body">
                  <div className="pass__main">
                    <span className="pass__icon"><Icon icon={icon} weight="duotone" /></span>
                    <h3>{name}</h3>
                    <p className="pass__tag">{tag}</p>
                    <p className="pass__who"><Icon icon={Users} /><span><span className="sr-only">For: </span>{who}</span></p>
                    {i === 0 && <Button to="/contact?interest=Training" icon={ArrowRight}>Plan a programme</Button>}
                  </div>
                  <div className="pass__stub" aria-hidden="true">
                    <span className="pass__no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="pass__label">Edge Academy</span>
                    <span className="pass__code" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <SectionHead title="Taught by people who do the work." />
          <ol className="why-list">
            {WHY_LEARN.map(([t, d], i) => (
              <Reveal as="li" key={t} i={i}><span className="why-list__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow center">
          <SectionHead center title="Train the whole team, your way." lead="Custom programmes for your sector, systems and policies, delivered on-site or online." />
          <Button to="/contact?interest=Training" icon={ArrowRight}>Plan a programme</Button>
        </div>
      </section>
    </main>
  );
}
