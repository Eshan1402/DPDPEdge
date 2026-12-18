import { Link } from "react-router-dom";
import LegalPage, { Table } from "../../components/legal/LegalPage.jsx";
import Fill from "../../components/legal/Fill.jsx";
import PrivacyContact from "../../components/legal/PrivacyContact.jsx";
import { company, OFFICES } from "../../data/company.js";

const Mail = () => <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>;

const sections = [
  { id: "who", heading: "Who we are", body: <>
    <p>DPDP Edge is an initiative of {company.finbridgeLegal} and <Fill k="matayoLegal" />. For the personal data collected through this website, the <strong>Data Fiduciary</strong> under the Digital Personal Data Protection Act, 2023 (the "Act") and the Digital Personal Data Protection Rules, 2025 (the "Rules") is <Fill k="dataFiduciary" />.</p>
    <p>Offices: {OFFICES.map(o => `${o.label}, ${o.address}`).join("; ")}. For any privacy question, write to <Mail />.</p>
  </> },
  { id: "collect", heading: "What we collect, why, and for how long", body: <>
    <p>We collect only what each purpose needs. We collect nothing else through this website.</p>
    <Table head={["Personal data", "Purpose", "Ground", "How long we keep it"]} rows={[
      ["Contact form: name, work email, phone (optional), organisation, country, organisation size, sector, interest and message, with a record of your consent", "To respond to your enquiry", "Your consent", "Deleted automatically 12 months after we receive it, or sooner if you withdraw consent"],
      ["Readiness Check review: name, work email, company, and your readiness score, band and top three gap numbers", "To arrange and hold the free review you asked for", "Your consent", "Deleted automatically 12 months after we receive it, or sooner if you withdraw consent"],
      ["Partner Programme form: name, work email, firm, profession, city, number of clients, areas of interest and message", "To respond to your partnership enquiry", "Your consent", "Deleted automatically 12 months after we receive it, or sooner if you withdraw consent"],
      ["The Edge Brief newsletter: name and work email, from the Insights sign-up or the optional box on the contact form", "To send you the newsletter", "Your separate consent", "Until you unsubscribe or withdraw consent"],
      ["Data rights requests: name, email, request type and details", "To act on your request and keep a record that we did", "Our duties to Data Principals under the Act", "3 years from receipt, then deleted"],
      ["IP address, browser type and pages requested, recorded in server logs", "To keep the website secure and investigate misuse", "Reasonable security safeguards required by the Act and the Rules", "One year, then deleted"],
    ]} />
    <div className="callout"><p>The Readiness Check runs in your browser. Your individual answers are never sent to us. We only receive your score, band and top three gaps, and only if you book a review.</p></div>
  </> },
  { id: "not", heading: "What we do not do", body: (
    <ul>
      <li>We do not sell or rent personal data.</li>
      <li>We do not use advertising trackers, analytics cookies or profiling on this website.</li>
      <li>We do not knowingly collect personal data of children (anyone under 18) or of persons with a disability who have a lawful guardian.</li>
      <li>We do not use your data for any purpose other than the one it was collected for, without asking you first.</li>
    </ul>
  ) },
  { id: "consent", heading: "Your consent and how to withdraw it", body: <>
    <p>Where we rely on consent, it is free, specific, informed, unconditional and unambiguous, given by ticking a box that is unticked by default. You can withdraw it at any time, as easily as you gave it, by emailing <Mail /> with the subject line "Withdraw consent", or through our <Link to="/data-rights">data rights request form</Link>.</p>
    <p>Once you withdraw, we stop processing your data for that purpose within a reasonable time and delete it, unless the law requires us to keep it. Withdrawal does not affect processing that took place before it.</p>
  </> },
  { id: "share", heading: "Who we share it with", body: <>
    <p>We share personal data only with Data Processors who act on our instructions under a written contract, and only as needed:</p>
    <ul>
      <li><Fill k="hostingProvider" />, which hosts this website and its server logs.</li>
      <li><Fill k="databaseProvider" />, which stores form submissions.</li>
      <li><Fill k="emailProvider" />, which delivers and stores our email.</li>
    </ul>
    <p>We do not use analytics providers on this website. We may disclose personal data where the law requires it, for example to a court, regulator or the Data Protection Board of India.</p>
  </> },
  { id: "third", heading: "No third-party resources", body: (
    <p>Everything on this website, including fonts, icons and images, is served from our own server. No third party receives your IP address or any other data when you browse this site. Links to other websites, such as Instagram or Google Maps, only contact those services if you click them.</p>
  ) },
  { id: "transfer", heading: "Transfers outside India", body: (
    <p>Some of our processors may store or process data outside India. We transfer personal data only as permitted by the Act, never to a country the Central Government has restricted, and only under contracts that require the same level of protection.</p>
  ) },
  { id: "security", heading: "How we protect your data", body: <>
    <p>We use reasonable security safeguards, including encryption in transit (HTTPS), access limited to the people who need it, and rate limiting and validation on our forms.</p>
    <p>If a personal data breach affects you, we will tell you without delay, in plain language: what happened, the likely impact, what we are doing about it and what you can do. We will also report it to the Data Protection Board of India within the timelines in the Rules, including a detailed report within 72 hours.</p>
  </> },
  { id: "rights", heading: "Your rights", body: <>
    <p>Under the Act you have the right to:</p>
    <ul>
      <li><strong>Access information</strong> about the personal data we hold about you, how we process it, and who we have shared it with.</li>
      <li><strong>Correct, complete, update or erase</strong> your personal data.</li>
      <li><strong>Have a grievance resolved</strong> by us.</li>
      <li><strong>Nominate</strong> another person to exercise your rights if you die or become incapable.</li>
      <li><strong>Withdraw consent</strong> at any time.</li>
    </ul>
    <p>Use our <Link to="/data-rights">data rights request form</Link> (you will get a reference number), or email <Mail />. We may ask you to confirm your identity before acting on a request.</p>
    <p>The Act also sets out duties for Data Principals, such as not impersonating another person and not filing false or frivolous complaints.</p>
  </> },
  { id: "grievance", heading: "Grievances and complaints", body: <>
    <p>If you are unhappy with how we have handled your personal data, contact our Privacy Officer. We acknowledge every grievance within 2 working days and respond within the period set by the Rules (<Fill k="grievanceDays" /> days at most), aiming for much sooner.</p>
    <PrivacyContact />
    <p>If you are not satisfied with our response, you can complain to the Data Protection Board of India after using our grievance process, as provided in the Act.</p>
  </> },
  { id: "language", heading: "Language", body: (
    <p>This notice is published in English. You can ask for it in Hindi or any other language listed in the Eighth Schedule to the Constitution of India by emailing <Mail />.</p>
  ) },
  { id: "changes", heading: "Changes to this notice", body: (
    <p>We will update this notice when our processing changes. The date at the top shows the latest version. If a change affects processing based on your consent, we will ask for your consent again before it applies.</p>
  ) },
];

export default function Privacy() {
  return <LegalPage title="Privacy Notice" sections={sections}
    description="How DPDP Edge collects, uses and protects personal data under the Digital Personal Data Protection Act, 2023."
    lead="What personal data this website collects, why, how long we keep it, and how to use your rights under the Digital Personal Data Protection Act, 2023." />;
}
