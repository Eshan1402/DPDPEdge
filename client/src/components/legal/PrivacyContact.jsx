import { Link } from "react-router-dom";
import Fill from "./Fill.jsx";
import { company } from "../../data/company.js";

export default function PrivacyContact() {
  return (
    <address className="contact-card">
      <strong><Fill k="privacyOfficer" /></strong>
      <span>Privacy Officer, DPDP Edge</span>
      <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>
      <span><Fill k="address" /></span>
      <Link to="/data-rights">Submit a data rights request online</Link>
    </address>
  );
}
