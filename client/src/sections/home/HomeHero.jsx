import { useEffect, useRef, useState } from "react";
import { useScrubFx } from "../../hooks/useScrubFx.js";
import { ArrowRight } from "@phosphor-icons/react";
import { HERO_LINES, HEALTH_CHECK } from "../../data/site.js";
import { reduceMotion } from "../../lib/motion.js";
import HeroToggle from "../../components/brand/HeroToggle.jsx";
import Button from "../../components/ui/Button.jsx";
import Reveal from "../../components/ui/Reveal.jsx";

// "Protect it. Govern it. Secure it. Prove it." cycles every 3 seconds (a text swap: 4px travel, ease-out).
function RotatingLine() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setI(n => (n + 1) % HERO_LINES.length), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="rotator">
      <span className="sr-only">{HERO_LINES.join(" ")}</span>
      <span className="rotator__stage" aria-hidden="true">
        {HERO_LINES.map((l, n) => <span key={l} className={n === i ? "is-on" : ""}>{l}</span>)}
      </span>
    </p>
  );
}

export default function HomeHero() {
  const ref = useRef(null);
  useScrubFx(ref, "exit");
  return (
    <section ref={ref} className="hero">
      <div className="hero__grid-bg" aria-hidden="true" data-fx="bg" />
      <div className="wrap hero__inner">
        <div className="hero__copy" data-fx="content">
          <Reveal as="h1" className="hero__title" i={1}>Beyond privacy. <em>Into accountability.</em></Reveal>
          <Reveal i={2}><RotatingLine /></Reveal>
          <Reveal as="p" className="hero__lead" i={3}>
            In the AI era, every business runs on personal data, and every regulator, customer and investor wants to know how you handle it. DPDP Edge helps you protect it, govern it and prove it, from India's DPDP Act to global privacy laws.
          </Reveal>
          <Reveal className="hero__actions" i={4}>
            <Button to={HEALTH_CHECK} icon={ArrowRight}>Book a Privacy & Cyber Health Check</Button>
            <Button to="/readiness-check" variant="outline">Take the 2-minute Readiness Check</Button>
          </Reveal>
        </div>
        <HeroToggle />
      </div>
    </section>
  );
}
