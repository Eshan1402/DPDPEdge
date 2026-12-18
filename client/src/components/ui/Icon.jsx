// Wraps a Phosphor icon in an <i> so the existing CSS icon selectors keep applying.
export default function Icon({ icon: Glyph, weight = "light", className }) {
  return (
    <i className={className} aria-hidden="true">
      <Glyph weight={weight} />
    </i>
  );
}
