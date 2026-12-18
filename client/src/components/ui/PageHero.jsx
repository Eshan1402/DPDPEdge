import { useRef } from "react";
import Reveal from "./Reveal.jsx";
import { useScrubFx } from "../../hooks/useScrubFx.js";

// Header for inner pages: h1, sub-line, optional actions and side content.
export default function PageHero({ title, lead, children, aside }) {
  const ref = useRef(null);
  useScrubFx(ref, "exit");
  return (
    <section ref={ref} className={`page-hero${aside ? " page-hero--split" : ""}`}>
      <div className="wrap page-hero__grid" data-fx="content">
        <div>
          <Reveal as="h1" className="page-hero__title" i={1}>{title}</Reveal>
          {lead && <Reveal as="p" className="page-hero__lead" i={2}>{lead}</Reveal>}
          {children && <Reveal className="page-hero__actions" i={3}>{children}</Reveal>}
        </div>
        {aside && <Reveal className="page-hero__aside" i={2}>{aside}</Reveal>}
      </div>
    </section>
  );
}
