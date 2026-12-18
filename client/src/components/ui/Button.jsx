import { Link } from "react-router-dom";

// Island pill button; `icon` renders in a nested circle (button-in-button).
export default function Button({ to, href, variant = "primary", size, icon: Glyph, className = "", children, ...rest }) {
  const cls = `btn btn--${variant}${size ? ` btn--${size}` : ""} ${className}`.trim();
  const inner = (
    <>
      {children}
      {Glyph && <span className="btn__icon" aria-hidden="true"><Glyph weight="light" /></span>}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}
