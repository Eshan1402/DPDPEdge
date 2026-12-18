import { Routes, Route, Navigate } from "react-router-dom";
import ScrollManager from "./components/layout/ScrollManager.jsx";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import PrivacyPath from "./pages/PrivacyPath.jsx";
import LawHub from "./pages/LawHub.jsx";
import ReadinessCheck from "./pages/ReadinessCheck.jsx";
import Academy from "./pages/Academy.jsx";
import Partner from "./pages/Partner.jsx";
import Insights from "./pages/Insights.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/legal/Privacy.jsx";
import Terms from "./pages/legal/Terms.jsx";
import Cookies from "./pages/legal/Cookies.jsx";
import Grievance from "./pages/legal/Grievance.jsx";
import Accessibility from "./pages/legal/Accessibility.jsx";
import DataRights from "./pages/legal/DataRights.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/privacy-path" element={<PrivacyPath />} />
          <Route path="/law-hub" element={<LawHub />} />
          {/* old URLs from the previous site structure */}
          <Route path="/who-we-serve" element={<Navigate to="/services#sectors" replace />} />
          <Route path="/dpdp-hub" element={<Navigate to="/law-hub" replace />} />
          <Route path="/readiness-check" element={<ReadinessCheck />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/grievance" element={<Grievance />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/data-rights" element={<DataRights />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
