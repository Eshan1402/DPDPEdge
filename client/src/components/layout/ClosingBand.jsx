import { ArrowRight } from "@phosphor-icons/react";
import { LogoMark } from "../brand/Logo.jsx";
import Button from "../ui/Button.jsx";
import { useRef } from "react";
import Reveal from "../ui/Reveal.jsx";
import { useScrubFx } from "../../hooks/useScrubFx.js";

export default function ClosingBand() {
  const ref = useRef(null);
  useScrubFx(ref, "arrive");
  return (
    <section ref={ref} className="closing" aria-labelledby="closing-title">
      <div className="wrap" data-fx="content">
        <Reveal className="closing__card">
          <LogoMark className="closing__mark" />
          <div className="closing__copy">
            <h2 id="closing-title">Ready to switch trust on?</h2>
            <p>One conversation is all it takes to find your starting point.</p>
          </div>
          <div className="closing__actions">
            <Button to="/contact?topic=call" icon={ArrowRight}>Book a consultation</Button>
            <Button to="/readiness-check" variant="outline">Take the Readiness Check</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
