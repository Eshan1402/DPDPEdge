import { useId } from "react";
import { Link } from "react-router-dom";

// The logo's toggle: gold pill, shield with tick on the left, navy knob with tick on the right ("switched on").
// `on={false}` draws the grey "off" state; the HeroToggle animates between them.
export function LogoMark({ className, on = true, title }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 120 64" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FDE68A" />
          <stop offset=".55" stopColor="#FCD34D" />
          <stop offset="1" stopColor="#F5A110" />
        </linearGradient>
      </defs>
      <rect className="mark__track" x="1" y="1" width="118" height="62" rx="31" fill={on ? `url(#${id}g)` : "#3A4766"} />
      <path className="mark__shield" d="M24 15 l12-4 l12 4 v13 c0 9-5.5 15-12 18 c-6.5-3-12-9-12-18z" fill="#0B1630" />
      <path className="mark__shield-tick" d="M30.5 28.5 l4 4 l7.5-8" fill="none" stroke={on ? "#FCD34D" : "#8D99B5"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <g className="mark__knob">
        <circle cx="88" cy="32" r="23" fill="#0B1630" />
        <path d="M78.5 32.5 l6.5 6.5 l12.5-13" fill="none" stroke={on ? "#FCD34D" : "#8D99B5"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// Full lock-up: mark + "DPDP Edge" wordmark (+ optional initiative line).
export default function Logo({ to = "/", tagline = false }) {
  return (
    <Link to={to} className="logo" aria-label="DPDP Edge home">
      <LogoMark className="logo__mark" />
      <span className="logo__text">
        <span className="logo__word">DPDP <b>Edge</b><sup>™</sup></span>
        {tagline && <span className="logo__tag">An initiative of <b>FINBRIDGE</b> <i>&amp;</i> <b>MATAYO</b></span>}
      </span>
    </Link>
  );
}
