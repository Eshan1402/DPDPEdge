import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { STAGES } from "../../data/path.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

// The six Edge Privacy Path stages as toggle badges, linking to the full 16-step page.
export default function PathBand({ title = "From hidden data to audit-ready.", lead = "Sixteen precise steps. Six decisive stages." }) {
  return (
    <section className="section section--alt">
      <div className="wrap">
        <SectionHead title={title} lead={lead} />
        <ol className="path-band">
          {STAGES.map((s, i) => (
            <Reveal as="li" key={s.id} i={i}>
              <Link to={`/privacy-path#${s.id}`} className="path-badge">
                <span className="path-badge__toggle" aria-hidden="true"><span /></span>
                <span className="path-badge__name">{s.name}</span>
                <span className="path-badge__plan">{s.plan}</span>
              </Link>
            </Reveal>
          ))}
        </ol>
        <Reveal className="section-link">
          <Link to="/privacy-path" className="text-link">Explore all 16 steps <ArrowRight aria-hidden="true" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
