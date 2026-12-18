import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reduceMotion } from "../../lib/motion.js";

gsap.registerPlugin(ScrollTrigger);

// Lenis smooth scrolling for the whole site (implement_lenis_scroll skill). It drives off GSAP's ticker and
// updates ScrollTrigger on every scroll, so GSAP and the scroll-linked sections stay in step. Off under reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -90 }, // in-page links glide too, stopping below the sticky header
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = time => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}
