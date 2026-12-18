import { useEffect, useState } from "react";
import { reduceMotion } from "../lib/motion.js";

// Eases from 0 to `end` once `active` turns true.
export function useCountUp(end, active, duration = 1600) {
  const [value, setValue] = useState(reduceMotion ? end : 0);
  useEffect(() => {
    if (!active || reduceMotion) return;
    let raf;
    const t0 = performance.now();
    const tick = t => {
      const p = Math.min((t - t0) / duration, 1);
      setValue(Math.round(end * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, active, duration]);
  return value;
}
