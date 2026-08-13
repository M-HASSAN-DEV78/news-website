import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './pagination.css';

export default function Pagination({ page, totalPages, onChange }) {
  const { isRtl } = useLanguage();
  if (totalPages <= 1) return null;

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => {
    return p === 1 || p === totalPages || Math.abs(p - page) <= 1;
  });

  const withGaps = [];
  let prev = 0;
  for (const p of pages) {
    if (p - prev > 1) withGaps.push('gap');
    withGaps.push(p);
    prev = p;
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        className="pagination__nav"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <PrevIcon size={16} />
      </button>
      {withGaps.map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} className="pagination__gap">…</span>
        ) : (
          <button
            key={p}
            className={`pagination__page ${p === page ? 'is-active' : ''}`}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}
      <button
        className="pagination__nav"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        <NextIcon size={16} />
      </button>
    </nav>
  );
}
