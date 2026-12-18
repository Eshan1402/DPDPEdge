import { Outlet } from "react-router-dom";
import CountdownStrip from "./CountdownStrip.jsx";
import Header from "./Header.jsx";
import ClosingBand from "./ClosingBand.jsx";
import Footer from "./Footer.jsx";
import SmoothScroll from "./SmoothScroll.jsx";

// Every page: countdown strip, sticky header, page content, closing band, footer.
export default function Layout() {
  return (
    <>
      <SmoothScroll />
      <a className="skip" href="#main">Skip to content</a>
      <CountdownStrip />
      <Header />
      <Outlet />
      <ClosingBand />
      <Footer />
    </>
  );
}
