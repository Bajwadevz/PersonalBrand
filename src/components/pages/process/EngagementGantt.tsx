/**
 * Hero visual for /how-it-works: an indicative engagement plan drawn as a
 * small Gantt chart. Bars grow in on load under .motion-ok only.
 * Week positions are illustrative ranges, not a commitment.
 */
const rows = [
  { n: "01", label: "Free call", note: "20 min", long: "20 minutes on video", start: 0, span: 0.6, kind: "dot" },
  { n: "02", label: "Setup", note: "3-week plan", long: "A three-week plan", start: 0.6, span: 3.0, kind: "bar" },
  { n: "03", label: "First 30 days", note: "included", long: "Run by us, included", start: 3.6, span: 4.0, kind: "bar" },
  { n: "04", label: "We run it", note: "monthly", long: "Monthly, optional", start: 7.6, span: 1.4, kind: "open" },
] as const;
const WEEKS = 9;

export default function EngagementGantt() {
  return (
    <figure className="hiw-gantt glass" aria-label="Indicative timeline: a free 20-minute call, setup on a three-week plan, the first 30 days run by us, then an optional monthly service.">
      <figcaption className="hiw-gantt-cap">
        <span>Typical timeline</span>
        <span className="hiw-tag">Indicative</span>
      </figcaption>
      <div className="hiw-gantt-axis" aria-hidden="true">
        {Array.from({ length: WEEKS }, (_, i) => <span key={i}>W{i + 1}</span>)}
      </div>
      <ol className="hiw-gantt-rows" aria-hidden="true">
        {rows.map((r, i) => (
          <li key={r.label} style={{ ["--i" as string]: i }}>
            <span className="hiw-gantt-n">{r.n}</span>
            <span className="hiw-gantt-label">{r.label}</span>
            <span className="hiw-gantt-lane">
              <span
                className={`hiw-gantt-bar is-${r.kind}${r.span > 3 ? " is-wide" : ""}`}
                style={{ left: `${(r.start / WEEKS) * 100}%`, width: `${(r.span / WEEKS) * 100}%` }}
              >
                <em>{r.note}</em>
              </span>
            </span>
          </li>
        ))}
      </ol>
      {/* Under 768px the chart becomes a vertical list (round 2 spec 5.4). */}
      <ol className="hiw-gantt-list" aria-hidden="true">
        {rows.map(r => <li key={r.label}><span className="hiw-gantt-n">{r.n}</span><span className="hiw-gantt-label">{r.label}</span><span className="hiw-gantt-long">{r.long}</span></li>)}
      </ol>
      <p className="hiw-gantt-foot">Ranges depend on your systems, access and how quickly your team can test.</p>
    </figure>
  );
}
