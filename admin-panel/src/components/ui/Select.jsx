export default function Select({ label, error, className = "", id, children, ...rest }) {
  const inputId = id || rest.name;
  return (
    <label className="block" htmlFor={inputId}>
      {label && (
        <span className="block text-xs font-medium text-slate-600 mb-1.5">{label}</span>
      )}
      <select
        id={inputId}
        className={`w-full rounded border bg-paper-100 px-3 py-2 text-sm text-ink_text focus:outline-none focus:ring-2 focus:ring-ink-900/20 focus:border-ink-700 transition-colors ${
          error ? "border-press-600" : "border-line"
        } ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error && <span className="block text-xs text-press-600 mt-1">{error}</span>}
    </label>
  );
}
