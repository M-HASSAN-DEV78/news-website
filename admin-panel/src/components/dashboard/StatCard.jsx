import Skeleton from "../ui/Skeleton";

export default function StatCard({ label, value, icon: Icon, tone = "ink", loading }) {
  const tones = {
    ink: "text-ink-900",
    press: "text-press-600",
    wire: "text-wire-600",
    amber: "text-amber-600",
  };
  return (
    <div className="bg-paper-100 border border-line rounded-lg p-4 shadow-card">
      <div className="flex items-start justify-between">
        <span className="font-mono text-[10px] tracking-widest uppercase text-slate-500">
          {label}
        </span>
        {Icon && <Icon size={15} className={tones[tone]} strokeWidth={1.8} />}
      </div>
      {loading ? (
        <Skeleton className="h-8 w-16 mt-2" />
      ) : (
        <p className={`font-display text-3xl mt-1 ${tones[tone]}`}>{value ?? "—"}</p>
      )}
    </div>
  );
}
