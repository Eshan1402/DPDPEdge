import { Link } from "react-router-dom";
import { ArrowUpRight, InstagramLogo, LinkedinLogo, Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react";
import Logo from "../brand/Logo.jsx";
import Fill from "../legal/Fill.jsx";
import Icon from "../ui/Icon.jsx";
import { company, OFFICES } from "../../data/company.js";

const SERVICES = [["/services#dpdp", "DPDP Compliance"], ["/services#global", "Global Privacy"], ["/services#grc", "GRC"], ["/services#cyber", "Cyber Security"], ["/services#ai", "AI Governance"], ["/services#audit", "Audit & Assurance"], ["/services#managed", "DPO & vCISO"]];
const LEARN = [["/law-hub", "Law Hub"], ["/law-hub#timeline", "Key Dates"], ["/privacy-path", "Privacy Path"], ["/academy", "Academy"], ["/insights", "Insights"]];
const COMPANY = [["/about", "Who We Are"], ["/about#team", "Team"], ["/partner", "Partner With Us"], ["/contact", "Contact"]];

const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children} <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>;

// Background "data in transit": rows the packets travel on, as [grid row, seconds per pass, delay, reverse?].
const PACKETS = [[2, 9, 0, 0], [4, 13, 3, 1], [6, 11, 6, 0], [8, 15, 1, 1], [10, 10, 8, 0], [13, 14, 4, 1]];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bg" aria-hidden="true">
        <span className="footer__glow" /><span className="footer__glow footer__glow--2" />
        {PACKETS.map(([r, d, delay, rev]) => (
          <span key={r} className={`footer__packet${rev ? " is-rev" : ""}`} style={{ "--r": r, "--d": `${d}s`, "--delay": `${-delay}s` }} />
        ))}
      </div>
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo tagline />
          <p>Privacy · Governance · Cyber Security. Beyond privacy. Into accountability.</p>
        </div>
        <nav aria-label="Services">
          <p className="footer__h">Services</p>
          {SERVICES.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}
        </nav>
        <nav aria-label="Learn">
          <p className="footer__h">Learn</p>
          {LEARN.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}
          <Ext href={company.instagramUrl}><InstagramLogo aria-hidden="true" /> Instagram</Ext>
          <Ext href={company.linkedinUrl}><LinkedinLogo aria-hidden="true" /> LinkedIn</Ext>
        </nav>
        <nav aria-label="Company">
          <p className="footer__h">Company</p>
          {COMPANY.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}
          <Ext href={company.finbridgeUrl}>Finbridge Advisors</Ext>
          {company.matayoUrl ? <Ext href={company.matayoUrl}>MATAYO</Ext> : <span><span className="todo">[MATAYO website]</span></span>}
        </nav>
        <address className="footer__contact">
          <p className="footer__h">Contact</p>
          {OFFICES.map(o => <span key={o.label}><Icon icon={MapPin} /><span><b className="footer__office">{o.label}</b><br />{o.address}</span></span>)}
          <a href={`tel:${company.phone.replaceAll(" ", "")}`}><Icon icon={Phone} />{company.phone}</a>
          <a href={`mailto:${company.email}`}><Icon icon={EnvelopeSimple} />{company.email}</a>
        </address>
      </div>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} DPDP Edge, an initiative of {company.finbridgeLegal} &amp; <Fill k="matayoLegal" />.</p>
        <nav aria-label="Legal">
          <Link to="/privacy">Privacy Notice</Link>
          <Link to="/cookies">Cookie Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/grievance">Contact our Privacy Officer</Link>
          <Link to="/data-rights">Data Rights Request</Link>
          <Link to="/accessibility">Accessibility</Link>
          <Link to="/cookies#preferences">Manage cookie preferences</Link>
        </nav>
      </div>
    </footer>
  );
}
