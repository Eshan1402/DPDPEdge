import LegalPage, { Table } from "../../components/legal/LegalPage.jsx";
import PrivacyContact from "../../components/legal/PrivacyContact.jsx";
import Fill from "../../components/legal/Fill.jsx";
import { company } from "../../data/company.js";

const Mail = () => <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>;

const sections = [
  { id: "officer", heading: "Grievance Officer", body: <>
    <p>Under the Digital Personal Data Protection Act, 2023 we publish the contact details of the person who answers questions about our processing of personal data and handles grievances.</p>
    <PrivacyContact />
  </> },
  { id: "how", heading: "How to raise a grievance", body: <>
    <p>Email <Mail /> with the subject line "Grievance". Please include:</p>
    <ul>
      <li>your name and the email address you used with us;</li>
      <li>what happened and when;</li>
      <li>what you would like us to do.</li>
    </ul>
    <p>We may ask you to confirm your identity before sharing or changing personal data. You can also use the same route to exercise your rights to access, correction, erasure or nomination.</p>
  </> },
  { id: "timeline", heading: "What happens next", body: (
    <Table head={["Step", "Timeline"]} rows={[
      ["We acknowledge your grievance with a reference number", "Within 2 working days"],
      ["We investigate and send you a written response", "As soon as possible, and within 30 days for most requests"],
      ["Outer limit under the DPDP Rules, 2025", <>Never later than the maximum period set by the Rules (<Fill k="grievanceDays" /> days)</>],
    ]} />
  ) },
  { id: "escalate", heading: "Escalating to the Data Protection Board", body: (
    <p>If you are not satisfied with our response, or we do not respond in time, you can file a complaint with the Data Protection Board of India. Under the Act, you must use our grievance process first.</p>
  ) },
  { id: "nominate", heading: "Nominating someone", body: (
    <p>You can nominate another person to exercise your rights if you die or become incapable. To do this, email us with the nominee's name and contact details.</p>
  ) },
];

export default function Grievance() {
  return <LegalPage title="Grievance Redressal" sections={sections}
    description="How to raise a grievance with DPDP Edge's Grievance Officer under the DPDP Act, 2023."
    lead="How to raise a concern about your personal data, and what to expect from us." />;
}
