import Reveal from "./Reveal.jsx";

// Heading + lead, stacked. `center` for centred sections.
export default function SectionHead({ title, lead, center, as: H = "h2", id }) {
  return (
    <header className={`section-head${center ? " section-head--center" : ""}`}>
      <Reveal as={H} className="h2" id={id} i={1}>{title}</Reveal>
      {lead && <Reveal as="p" className="lead" i={2}>{lead}</Reveal>}
    </header>
  );
}
