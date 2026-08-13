export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-paper-200 flex items-center justify-center mb-4">
          <Icon size={20} className="text-slate-500" strokeWidth={1.75} />
        </div>
      )}
      <h3 className="font-display text-lg text-ink_text mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-slate-500 max-w-sm mb-4">{description}</p>
      )}
      {action}
    </div>
  );
}
