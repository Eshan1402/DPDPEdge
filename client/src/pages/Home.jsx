import { usePageMeta } from "../hooks/usePageMeta.js";
import HomeHero from "../sections/home/HomeHero.jsx";
import StampedDates from "../sections/home/StampedDates.jsx";
import TrustStack from "../sections/home/TrustStack.jsx";
import DataDay from "../sections/home/DataDay.jsx";
import Lifecycle from "../sections/home/Lifecycle.jsx";
import AiBand from "../sections/home/AiBand.jsx";
import PathBand from "../components/ui/PathBand.jsx";
import WhyUs from "../sections/home/WhyUs.jsx";
import LatestLaw from "../sections/home/LatestLaw.jsx";

export default function Home() {
  usePageMeta("DPDP Edge | Privacy, Governance & Cyber Security", "DPDP Act, global privacy, GRC and cyber security in one accountable team. Protect your data, govern it and prove it.", true);
  return (
    <main id="main">
      <HomeHero />
      <StampedDates />
      <TrustStack />
      <DataDay />
      <Lifecycle />
      <AiBand />
      <PathBand />
      <WhyUs />
      <LatestLaw />
    </main>
  );
}
