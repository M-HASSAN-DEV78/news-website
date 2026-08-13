export default function FullScreenLoader({ label = "Loading…" }) {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-paper gap-4">
      <div className="w-9 h-9 border-2 border-ink-900 border-t-transparent rounded-full animate-spin" />
      <p className="font-mono text-xs tracking-widest uppercase text-slate-500">{label}</p>
    </div>
  );
}
