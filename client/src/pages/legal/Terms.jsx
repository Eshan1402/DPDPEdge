import { Link } from "react-router-dom";
import LegalPage from "../../components/legal/LegalPage.jsx";
import Fill from "../../components/legal/Fill.jsx";
import { company } from "../../data/company.js";

const sections = [
  { id: "accept", heading: "Accepting these terms", body: (
    <p>These terms govern your use of this website, operated by <Fill k="dataFiduciary" /> under the brand DPDP Edge. By using the website you agree to them. If you do not agree, please do not use the website.</p>
  ) },
  { id: "advice", heading: "No legal advice", body: <>
    <p>Everything on this website, including the readiness check, FAQs and articles, is general information about data protection law. It is not legal advice, and using this website does not create an adviser-client relationship of any kind.</p>
    <p>A professional relationship starts only when we both sign a written engagement letter. For decisions about your own obligations, take advice that considers your specific facts.</p>
  </> },
  { id: "quiz", heading: "The readiness check", body: (
    <p>The readiness check gives an indicative score based only on your answers. It is not an audit, assessment or certification, and it does not confirm that you comply with the Act.</p>
  ) },
  { id: "ip", heading: "Intellectual property", body: (
    <p>The text, design, logos and graphics on this website belong to us or our licensors. You may view and print pages for your own reference. You may not copy, republish or commercially exploit them without our written permission. Photographs are used under the licence of their provider.</p>
  ) },
  { id: "use", heading: "Acceptable use", body: <>
    <p>You agree not to:</p>
    <ul>
      <li>attempt unauthorised access to the website, its servers or connected systems;</li>
      <li>introduce viruses or other harmful code, or disrupt the website's operation;</li>
      <li>scrape or harvest content or data by automated means;</li>
      <li>submit false information or impersonate another person through our forms.</li>
    </ul>
    <p>Such conduct may also be an offence under the Information Technology Act, 2000.</p>
  </> },
  { id: "links", heading: "Third-party links", body: (
    <p>The website may link to third-party websites. We are not responsible for their content or practices. Their own terms and privacy policies apply.</p>
  ) },
  { id: "warranty", heading: "Disclaimer", body: (
    <p>We take care to keep the website accurate and up to date, but the law and its interpretation change. The website is provided "as is", without warranties of any kind, to the extent permitted by law. We do not guarantee that it will be uninterrupted or error-free.</p>
  ) },
  { id: "liability", heading: "Limitation of liability", body: (
    <p>To the extent permitted by law, we are not liable for any indirect or consequential loss, or for any loss arising from reliance on the website's content. Nothing in these terms limits liability that cannot be limited under Indian law.</p>
  ) },
  { id: "indemnity", heading: "Indemnity", body: (
    <p>You agree to indemnify us against claims arising from your breach of these terms or your misuse of the website.</p>
  ) },
  { id: "privacy", heading: "Privacy", body: (
    <p>Our <Link to="/privacy">Privacy Notice</Link> explains how we process personal data, and our <Link to="/cookies">Cookie Policy</Link> explains what the website stores on your device.</p>
  ) },
  { id: "law", heading: "Governing law and jurisdiction", body: (
    <p>These terms are governed by the laws of India. The courts at <Fill k="jurisdictionCity" /> have exclusive jurisdiction over any dispute arising from them.</p>
  ) },
  { id: "general", heading: "Changes and general terms", body: (
    <p>We may update these terms from time to time. The date at the top shows the latest version, and continued use of the website means you accept the updated terms. If any provision is found unenforceable, the rest remain in effect.</p>
  ) },
  { id: "contact", heading: "Contact", body: (
    <p>Questions about these terms: <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
  ) },
];

export default function Terms() {
  return <LegalPage title="Terms of Use" sections={sections}
    description="Terms governing use of the DPDP Edge website."
    lead="The rules for using this website. Please read them along with our Privacy Notice." />;
}
