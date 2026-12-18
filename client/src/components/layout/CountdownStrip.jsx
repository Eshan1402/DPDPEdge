import { Link } from "react-router-dom";
import { DEADLINE } from "../../data/company.js";

// Thin bar above the header. Switches its message itself once the deadline passes.
export default function CountdownStrip() {
  const days = Math.ceil((DEADLINE - Date.now()) / 864e5);
  return (
    <div className="strip">
      <p className="wrap strip__inner">
        {days > 0
          ? <span>DPDP core obligations apply from <b>13 May 2027</b>. <b className="strip__days">{days} days</b> to go.</span>
          : <span>DPDP obligations are now in force.</span>}
        <Link to="/readiness-check" className="strip__link">Check your readiness <span aria-hidden="true">→</span></Link>
      </p>
    </div>
  );
}
