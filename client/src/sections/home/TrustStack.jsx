import { Link } from "react-router-dom";
import { TRUST_STACK, STACK_LINE } from "../../data/site.js";
import Icon from "../../components/ui/Icon.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";

export default function TrustStack() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title="One partner. Every layer of trust." />
        <ul className="stack">
          {TRUST_STACK.map((t, i) => (
            <Reveal as="li" key={t.id} i={i % 4}>
              <Link to={`/services#${t.id}`} className={`stack__tile tone-${t.tone}`}>
                <Icon icon={t.icon} className="stack__icon" />
                <span>{t.name}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" className="stack__line">{STACK_LINE}</Reveal>
      </div>
    </section>
  );
}
