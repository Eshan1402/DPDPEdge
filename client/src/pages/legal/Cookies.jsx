import { Link } from "react-router-dom";
import LegalPage from "../../components/legal/LegalPage.jsx";

const sections = [
  { id: "short", heading: "The short version", body: <>
    <div className="callout"><p>This website does not set any cookies, and it does not use local storage, tracking pixels or analytics.</p></div>
    <p>That is why you do not see a cookie banner. We would rather not collect data we do not need.</p>
  </> },
  { id: "what", heading: "What cookies are", body: (
    <p>Cookies are small files a website stores in your browser. Similar technologies include local storage and tracking pixels. Some are essential for a site to work, while others track behaviour for analytics or advertising.</p>
  ) },
  { id: "third", heading: "Third parties", body: (
    <p>All fonts, icons, scripts and images on this website are served from our own server, so no third party can set cookies or see your visit. Our <Link to="/privacy#third">Privacy Notice</Link> explains this in more detail.</p>
  ) },
  { id: "future", heading: "If this changes", body: (
    <p>If we ever add cookies that are not strictly necessary, such as analytics, we will update this policy first. We will also ask for your consent through a banner that blocks those cookies until you agree, with "Reject" as easy to choose as "Accept".</p>
  ) },
  { id: "preferences", heading: "Your cookie preferences", body: <>
    <p>There is nothing to switch on or off today: this website sets no cookies at all, so we show no banner rather than ask you to approve something that does not exist.</p>
    <p>If we ever add optional cookies, a banner will offer <strong>Accept all</strong>, <strong>Reject all</strong> and <strong>Customise</strong>, with every non-essential cookie off until you choose, and this section will let you change your choice at any time.</p>
  </> },
  { id: "control", heading: "Controlling cookies", body: (
    <p>You can block or delete cookies at any time in your browser settings. Because this website sets none, blocking cookies will not affect how it works.</p>
  ) },
];

export default function Cookies() {
  return <LegalPage title="Cookie Policy" sections={sections}
    description="DPDP Edge does not use cookies, local storage or analytics on its website."
    lead="What this website stores on your device. In short: nothing." />;
}
