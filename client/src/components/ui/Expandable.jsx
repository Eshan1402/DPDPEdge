import { useEffect, useId, useRef, useState } from "react";

// Headline that opens its body on click. Height animates to the measured content (better-motion: measure an
// inner wrapper, animate the outer). Controlled when `open` is passed, so a page can open one from outside.
export default function Expandable({ title, hook, meta, children, open: openProp, onToggle, defaultOpen = false, as: H = "h3", id, className = "" }) {
  const [own, setOwn] = useState(defaultOpen);
  const open = openProp ?? own;
  const toggle = () => (onToggle ? onToggle(!open) : setOwn(o => !o));
  const bodyRef = useRef(null);
  const [height, setHeight] = useState(0);
  const panelId = useId();

  useEffect(() => {
    const el = bodyRef.current;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`xp${open ? " is-open" : ""} ${className}`.trim()} id={id}>
      <H className="xp__h">
        <button type="button" className="xp__btn" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
          <span className="xp__text">
            {meta && <span className="xp__meta">{meta}</span>}
            <span className="xp__title">{title}</span>
            {hook && <span className="xp__hook">{hook}</span>}
          </span>
          <span className="xp__switch" aria-hidden="true"><span /></span>
        </button>
      </H>
      <div className="xp__panel" id={panelId} style={{ height: open ? height : 0 }} inert={!open}>
        <div className="xp__body" ref={bodyRef}>{children}</div>
      </div>
    </div>
  );
}
