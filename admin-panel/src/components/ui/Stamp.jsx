const TONES = {
  published: "border-wire-600 text-wire-600",
  draft: "border-amber-600 text-amber-600",
  breaking: "border-press-600 text-press-600",
  featured: "border-ink-700 text-ink-700",
  trending: "border-ink-700 text-ink-700",
  hidden: "border-slate-400 text-slate-500",
  active: "border-wire-600 text-wire-600",
  inactive: "border-slate-400 text-slate-500",
};

const DOT = {
  published: "bg-wire-600",
  draft: "bg-amber-600",
  breaking: "bg-press-600",
  featured: "bg-ink-700",
  trending: "bg-ink-700",
  hidden: "bg-slate-400",
  active: "bg-wire-600",
  inactive: "bg-slate-400",
};

/** Press-stamp style status badge — the panel's signature UI element. */
export default function Stamp({ tone = "draft", children }) {
  return (
    <span className={`stamp ${TONES[tone] || TONES.draft}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${DOT[tone] || DOT.draft}`} />
      {children}
    </span>
  );
}
