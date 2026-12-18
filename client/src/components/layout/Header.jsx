import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAV, HEALTH_CHECK } from "../../data/site.js";
import Logo from "../brand/Logo.jsx";
import Button from "../ui/Button.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = e => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header__inner">
        <Logo />
        <nav className="header__nav" aria-label="Primary">
          {NAV.map(n => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
        </nav>
        <div className="header__actions">
          <Button to="/readiness-check" variant="outline" size="sm" className="header__quiz">Free Readiness Check</Button>
          <Button to={HEALTH_CHECK} size="sm" className="header__cta">Book a Health Check</Button>
          <button className={`burger${open ? " is-open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Mobile">
            {NAV.map((n, i) => <NavLink key={n.to} to={n.to} style={{ "--d": i }}>{n.label}</NavLink>)}
          </nav>
          <div className="mobile-menu__actions">
            <Button to="/readiness-check" variant="outline">Free Readiness Check</Button>
            <Button to={HEALTH_CHECK}>Book a Privacy & Cyber Health Check</Button>
          </div>
        </div>
      )}
    </header>
  );
}
