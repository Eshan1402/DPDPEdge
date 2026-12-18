import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// New page: start at the top. Hash link (e.g. /#services from a legal page): scroll to that section.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0); // newer browsers return a Promise here, so never return it from the effect
      return;
    }
    const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(id);
  }, [pathname, hash]);
  return null;
}
