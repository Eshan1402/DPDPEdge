import LegalPage from "../../components/legal/LegalPage.jsx";
import { company, LEGAL_UPDATED } from "../../data/company.js";

const sections = [
  { id: "commit", heading: "Our commitment", body: (
    <p>We want everyone to be able to use this website, including people who use screen readers, keyboard navigation, magnification or voice control. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, the standard that India's Guidelines for Indian Government Websites (GIGW) are based on.</p>
  ) },
  { id: "features", heading: "What we have done", body: (
    <ul>
      <li>A "Skip to content" link as the first item on every page.</li>
      <li>Every feature works with a keyboard, with visible focus outlines.</li>
      <li>Text and buttons meet the WCAG AA contrast ratio of 4.5:1.</li>
      <li>Navy and gold brand colours were checked for contrast: body text is at least 6:1, well above the 4.5:1 minimum.</li>
      <li>Animations stop when your device's "reduce motion" setting is on.</li>
      <li>Form fields have visible labels, and errors are described in text and announced to screen readers.</li>
      <li>Images have text alternatives, and decorative images are hidden from screen readers.</li>
      <li>Pages use headings, landmarks and lists so assistive technology can navigate them.</li>
      <li>Layouts work from 320px wide phones to large desktops, and text can be zoomed to 200%.</li>
    </ul>
  ) },
  { id: "limits", heading: "Known limitations", body: <>
    <ul>
      <li>The Readiness Check moves keyboard focus to each new question; tell us if this works poorly with your screen reader.</li>
      <li>The website needs JavaScript to display. Without it, you will see our email address instead.</li>
    </ul>
    <p>We are working on these.</p>
  </> },
  { id: "feedback", heading: "Feedback", body: (
    <p>If you find a barrier on this website, email <a href={`mailto:${company.email}`}>{company.email}</a> with the page address and a short description. We aim to reply within 5 business days and can provide information in another format if you need it.</p>
  ) },
  { id: "review", heading: "Review", body: <p>This statement was last reviewed on {LEGAL_UPDATED}.</p> },
];

export default function Accessibility() {
  return <LegalPage title="Accessibility Statement" sections={sections}
    description="DPDP Edge's commitment to WCAG 2.1 AA accessibility."
    lead="How we make this website usable for everyone, and how to tell us if something does not work for you." />;
}
