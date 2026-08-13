import Spinner from "./Spinner";

const variants = {
  primary: "bg-ink-900 text-paper hover:bg-ink-800 border border-ink-900",
  danger: "bg-press-600 text-white hover:bg-press-700 border border-press-600",
  ghost: "bg-transparent text-ink_text hover:bg-paper-200 border border-transparent",
  outline: "bg-transparent text-ink_text hover:bg-paper-200 border border-line",
};

const sizes = {
  sm: "text-xs px-2.5 py-1.5",
  md: "text-sm px-3.5 py-2",
  lg: "text-sm px-5 py-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  icon: Icon,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading ? <Spinner /> : Icon ? <Icon size={16} strokeWidth={2} /> : null}
      {children}
    </button>
  );
}
