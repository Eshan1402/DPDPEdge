import { useState } from "react";
import { Fingerprint } from "@phosphor-icons/react";
import { LIFECYCLE } from "../../data/site.js";
import Reveal from "../../components/ui/Reveal.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";

const R = 150, r = 96, C = 170; // outer radius, inner radius, centre
const GAP = 0.035; // radians between segments

// One ring segment as an SVG path between two angles (0 = top, clockwise).
function arc(i, n) {
  const a0 = (i / n) * 2 * Math.PI + GAP, a1 = ((i + 1) / n) * 2 * Math.PI - GAP;
  const p = (rad, a) => [C + rad * Math.sin(a), C - rad * Math.cos(a)];
  const [x0, y0] = p(R, a0), [x1, y1] = p(R, a1), [x2, y2] = p(r, a1), [x3, y3] = p(r, a0);
  return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 0 0 ${x3} ${y3}Z`;
}

// The data lifecycle ring: seven segments; hover, focus or tap one to see its risk and control.
export default function Lifecycle() {
  const [active, setActive] = useState(0);
  const cur = LIFECYCLE[active];
  return (
    <section className="section">
      <div className="wrap lifecycle">
        <div>
          <SectionHead title="Seven moments that matter." lead="Collect, store, use, share, transfer, retain, erase. Choose a moment to see where trust is lost, and how to keep it." />
          <Reveal className="lifecycle__panel card" aria-live="polite">
            <p className="lifecycle__step">{String(active + 1).padStart(2, "0")} · {cur.name}</p>
            <p><span className="lifecycle__label">Risk</span>{cur.risk}</p>
            <p><span className="lifecycle__label lifecycle__label--ok">Control</span>{cur.control}</p>
          </Reveal>
        </div>
        <Reveal className="ring">
          <svg viewBox="0 0 340 340" role="group" aria-label="Data lifecycle stages">
            {LIFECYCLE.map((s, i) => {
              const a = ((i + 0.5) / LIFECYCLE.length) * 2 * Math.PI, mid = (R + r) / 2;
              return (
                <g key={s.name} className={`ring__seg${i === active ? " is-on" : ""}`} role="button" tabIndex={0} aria-pressed={i === active} aria-label={s.name}
                   onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                   onKeyDown={e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(i))}>
                  <path d={arc(i, LIFECYCLE.length)} />
                  <text x={C + mid * Math.sin(a)} y={C - mid * Math.cos(a)} dy="0.35em">{s.name}</text>
                </g>
              );
            })}
            <circle cx={C} cy={C} r={r - 14} className="ring__core" />
            {/* "Your data" at the centre: a fingerprint, the most personal data there is */}
            <circle cx={C} cy={C - 16} r="30" className="ring__core-glow" />
            <Fingerprint x={C - 24} y={C - 40} width={48} height={48} weight="duotone" className="ring__core-icon" aria-hidden="true" />
            <text x={C} y={C + 34} className="ring__core-text">Your data</text>
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
