import { useInView } from "../../hooks/useInView.js";

// Fade-up-with-blur entry; `i` staggers siblings.
export default function Reveal({ as: Tag = "div", i = 0, className = "", style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal${inView ? " is-in" : ""} ${className}`.trim()} style={{ "--i": i, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
