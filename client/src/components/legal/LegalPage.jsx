import { usePageMeta } from "../../hooks/usePageMeta.js";
import { LEGAL_UPDATED, NOTICE_VERSION } from "../../data/company.js";

// Shared document layout: title block, sticky table of contents, numbered sections.
export default function LegalPage({ title, description, lead, sections }) {
  usePageMeta(title, description);
  return (
    <main id="main" className="legal">
        <div className="wrap">
          <header className="legal__head">
            <h1>{title}</h1>
            <p className="legal__meta">Last updated {LEGAL_UPDATED}. Version {NOTICE_VERSION}</p>
            <p className="lead">{lead}</p>
          </header>
          <div className="legal__grid">
            <nav className="legal__toc" aria-label="On this page">
              <p className="toc__h">On this page</p>
              <ol>{sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>)}</ol>
            </nav>
            <article className="legal__body">
              {sections.map(s => (
                <section id={s.id} key={s.id}>
                  <h2>{s.heading}</h2>
                  {s.body}
                </section>
              ))}
            </article>
          </div>
        </div>
    </main>
  );
}

export function Table({ head, rows }) {
  return (
    <div className="legal__table">
      <table>
        <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
