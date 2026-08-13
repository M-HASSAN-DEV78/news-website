import { format } from "date-fns";

/**
 * Signature element: a wire-service "edition strip" — the running header a
 * press desk would show above the fold, restating the day's key counters
 * as a ticker instead of another card grid.
 */
export default function EditionStrip({ stats }) {
  const today = format(new Date(), "EEEE, d MMMM yyyy");
  const items = [
    ["Live", stats?.published],
    ["In the queue", stats?.drafts],
    ["Breaking", stats?.breaking],
    ["On the wire", stats?.trending],
  ];

  return (
    <div className="bg-ink-900 text-paper rounded-lg px-5 py-3.5 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-baseline gap-2.5">
        <span className="font-display text-lg leading-none">Edition</span>
        <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
          {today}
        </span>
      </div>
      <div className="flex items-center gap-5 font-mono text-xs">
        {items.map(([label, value]) => (
          <div key={label} className="flex items-baseline gap-1.5">
            <span className="text-paper text-sm font-semibold">{value ?? "—"}</span>
            <span className="text-slate-400 uppercase tracking-wider">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
