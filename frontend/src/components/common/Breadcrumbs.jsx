import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './breadcrumbs.css';

export default function Breadcrumbs({ items }) {
  const { t, isRtl } = useLanguage();
  const Sep = isRtl ? ChevronLeft : ChevronRight;
  const trail = [{ label: t.breadcrumbHome, to: '/' }, ...items];

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((item, i) => (
          <li key={i}>
            {i > 0 && <Sep size={14} className="breadcrumbs__sep" aria-hidden="true" />}
            {i === trail.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
