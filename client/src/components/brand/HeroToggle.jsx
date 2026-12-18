import { useEffect, useState } from "react";
import { LogoMark } from "./Logo.jsx";
import { reduceMotion } from "../../lib/motion.js";

// The hero visual: the logo's toggle starts "off" and switches "on" shortly after load.
export default function HeroToggle() {
  const [on, setOn] = useState(reduceMotion);
  useEffect(() => {
    if (reduceMotion) return;
    const t = setTimeout(() => setOn(true), 700);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`hero-toggle${on ? " is-on" : ""}`} aria-hidden="true">
      <div className="hero-toggle__glow" />
      <LogoMark className="hero-toggle__off" on={false} />
      <LogoMark className="hero-toggle__on" on />
      <p className="hero-toggle__label"><span className="off">Privacy: off</span><span className="on">Privacy: on</span></p>
    </div>
  );
}
