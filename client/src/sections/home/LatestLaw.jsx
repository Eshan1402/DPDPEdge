import { Link } from "react-router-dom";
import { ArrowRight, FilePdf } from "@phosphor-icons/react";
import { LAW_DOCS, LAW_TIMELINE } from "../../data/law.js";
import Icon from "../../components/ui/Icon.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";

// "Stay a step ahead": the official texts first, then the latest milestones from the Law Hub.
export default function LatestLaw() {
  const latest = LAW_TIMELINE.filter(t => new Date(t.date) <= Date.now()).slice(-1);
  return (
    <section className="section section--alt">
      <div className="wrap">
        <SectionHead title="Stay a step ahead." />
        <div className="law-cards">
          {LAW_DOCS.map((d, i) => (
            <Reveal as="article" key={d.title} className="card law-card" i={i}>
              <p className="law-card__tag"><Icon icon={FilePdf} /> Official text</p>
              <h3>{d.title}</h3>
              <p>{d.note}</p>
              {d.href
                ? <a className="text-link" href={d.href} target="_blank" rel="noopener noreferrer">Download PDF <ArrowRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                : <p><span className="todo">[Add PDF to client/public/docs/]</span></p>}
            </Reveal>
          ))}
          {latest.map(t => (
            <Reveal as="article" key={t.date} className="card law-card" i={2}>
              <p className="law-card__tag"><time dateTime={t.date}>{t.label}</time> · Update</p>
              <h3>{t.title}</h3>
              <p>Consent Managers can now register with the Board. Check that your consent flows can work with one.</p>
              <Link to="/law-hub#timeline" className="text-link">See the full timeline <ArrowRight aria-hidden="true" /></Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
