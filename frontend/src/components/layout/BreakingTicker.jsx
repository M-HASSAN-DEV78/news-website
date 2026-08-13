import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './breaking-ticker.css';

export default function BreakingTicker({ articles }) {
  const { lang, t } = useLanguage();
  if (!articles || articles.length === 0) return null;

  // Duplicate the list so the CSS marquee can loop seamlessly.
  const loopItems = [...articles, ...articles];

  return (
    <div className="breaking-ticker" role="region" aria-label={t.breakingLabel}>
      <div className="container breaking-ticker__inner">
        <span className="breaking-ticker__label">
          <Radio size={14} strokeWidth={2} aria-hidden="true" />
          {t.breakingLabel}
        </span>
        <div className="breaking-ticker__track-wrap">
          <ul className="breaking-ticker__track">
            {loopItems.map((article, i) => (
              <li key={`${article.id}-${i}`}>
                <Link to={`/article/${article.slug}`}>
                  {lang === 'ur' ? article.titleUrdu : article.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
