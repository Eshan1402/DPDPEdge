// A dated milestone (Law Hub timeline). "In force" / "Upcoming" is the static cue, so the state never rests on motion alone.
export default function DateCard({ item, extra }) {
  const done = new Date(`${item.date}T00:00:00+05:30`) <= Date.now();
  return (
    <div className={`date-card${done ? " is-done" : ""}`}>
      <p className="date-card__meta"><time dateTime={item.date}>{item.label}</time><span>{done ? "In force" : "Upcoming"}</span></p>
      <h3>{item.title}</h3>
      {extra}
    </div>
  );
}
