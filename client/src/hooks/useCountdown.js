import { useEffect, useState } from "react";

const pad = (n, l = 2) => String(n).padStart(l, "0");

export function useCountdown(deadline) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.max(0, deadline - now) / 1000;
  return {
    days: pad(Math.floor(s / 86400), 3),
    hours: pad(Math.floor(s / 3600) % 24),
    minutes: pad(Math.floor(s / 60) % 60),
    seconds: pad(Math.floor(s) % 60),
  };
}
