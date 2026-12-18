import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Scroll-scrubbed effects tied to Lenis's smooth scroll. Targets are wrappers, never .reveal elements,
// so they don't fight the CSS fade-ins. Skipped entirely under reduced motion.
//   "exit": hero content drifts up and fades as you scroll past it; its background moves slower (parallax).
//   "arrive": the block grows from 92% and settles as it scrolls into view.
export function useScrubFx(ref, kind) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = ref.current;
      if (kind === "exit") {
        const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
        gsap.to(root.querySelector("[data-fx=content]"), { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: st });
        const bg = root.querySelector("[data-fx=bg]");
        if (bg) gsap.to(bg, { yPercent: 25, ease: "none", scrollTrigger: st });
      } else {
        gsap.fromTo(root.querySelector("[data-fx=content]"), { scale: 0.92, y: 40 },
          { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top 45%", scrub: true } });
      }
    });
  }, { scope: ref });
}
