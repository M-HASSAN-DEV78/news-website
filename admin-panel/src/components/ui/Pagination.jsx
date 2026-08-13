import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null;
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-line">
      <span className="text-xs text-slate-500 font-mono">
        Page {page} of {pages}
      </span>
      <div className="flex items-center gap-1">
        <button
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="p-1.5 rounded border border-line disabled:opacity-40 hover:bg-paper-200"
          aria-label="Previous page"
        >
          <ChevronLeft size={14} />
        </button>
        <button
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
          className="p-1.5 rounded border border-line disabled:opacity-40 hover:bg-paper-200"
          aria-label="Next page"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
