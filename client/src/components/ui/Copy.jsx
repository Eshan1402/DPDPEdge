// Renders copy, underlining any [fact to confirm] so unfinished details are easy to spot before launch.
export default function Copy({ children }) {
  if (typeof children !== "string" || !children.includes("[")) return children ?? null;
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? <span key={i} className="todo">{part}</span> : part,
  );
}
