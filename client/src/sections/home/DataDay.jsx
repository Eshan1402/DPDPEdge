import { DAY_ACTS } from "../../data/site.js";
import Reveal from "../../components/ui/Reveal.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";

// "A day in the life of your data": three acts; each act's data points drop in as it scrolls into view.
export default function DataDay() {
  return (
    <section className="section section--alt">
      <div className="wrap">
        <SectionHead title="Where does your data go when no one's watching?"
          lead="Follow one customer's data through your business, and see where trust is won or lost." />
        <ol className="acts">
          {DAY_ACTS.map((a, i) => (
            <Reveal as="li" key={a.title} className={`act act--${a.title.toLowerCase()}`} i={i}>
              <p className="act__num">{a.act}</p>
              <h3>{a.title}</h3>
              <p className="act__hook">{a.hook}</p>
              <p>{a.body}</p>
              <ul className="act__chips" aria-label={`${a.title} examples`}>
                {a.sources.map((s, n) => <li key={s} style={{ "--n": n }}>{s}</li>)}
              </ul>
            </Reveal>
          ))}
        </ol>
        <Reveal as="p" className="acts__close">Collect less. Protect more. <em>Prove everything.</em></Reveal>
      </div>
    </section>
  );
}
