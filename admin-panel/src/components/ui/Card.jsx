export default function Card({ children, className = "", ...rest }) {
  return (
    <div
      className={`bg-paper-100 border border-line rounded-lg shadow-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
