import { useEffect, useState } from "react";

// The id of the section crossing a thin band at ~35% of the viewport, or null.
export function useScrollSpy(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive(cur => (cur === e.target.id ? null : cur));
      });
    }, { rootMargin: "-35% 0px -64% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}
