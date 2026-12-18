import { useState } from "react";
import { FileArrowDown } from "@phosphor-icons/react";
import { SERIES, ARTICLES, DOWNLOADS } from "../data/more.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import Newsletter from "../components/forms/Newsletter.jsx";

export default function Insights() {
  usePageMeta("Insights | The Edge Journal", "Sharp, practical thinking on privacy, governance, cyber security and AI accountability, for leaders who need answers, not jargon.");
  const [series, setSeries] = useState(null);
  const tagline = series && SERIES.find(s => s[0] === series)[1];
  const shown = ARTICLES.filter(a => !series || a[0] === series);

  return (
    <main id="main">
      <PageHero title="Ideas that keep you a step ahead."
        lead="Sharp, practical thinking on privacy, governance, cyber security and AI accountability, written for leaders who need answers, not jargon." />

      <section className="section section--tight">
        <div className="wrap">
          <div className="filter" role="group" aria-label="Filter by series">
            {[null, ...SERIES.map(s => s[0])].map(s => (
              <button key={s ?? "all"} type="button" aria-pressed={series === s} onClick={() => setSeries(s)}>{s ?? "All series"}</button>
            ))}
          </div>
          {tagline && <p className="filter__tagline">{tagline}</p>}
          <div className="insight-grid">
            {shown.map(([s, t], i) => (
              <Reveal as="article" key={t} className="card insight" i={i % 3}>
                <p className="insight__meta">{s} · Publishing soon</p>
                <h3>{t}</h3>
              </Reveal>
            ))}
            {shown.length === 0 && <p className="muted-note">Articles in this series are on the way.</p>}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap split">
          <SectionHead title="The Edge Brief, in your inbox." lead="One email a fortnight. Law updates, practical tips and zero spam." />
          <Reveal className="card form-card"><Newsletter /></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="Toolkits for doers." />
          <div className="insight-grid">
            {DOWNLOADS.map((d, i) => (
              <Reveal as="article" key={d} className="card insight" i={i % 3}>
                <Icon icon={FileArrowDown} className="card__icon" />
                <h3>{d}</h3>
                <p className="insight__meta">Coming soon</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
