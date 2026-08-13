import { Link } from 'react-router-dom';
import { Clock, Eye } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { categoryLabel } from '../../data/categories';
import { resolveMediaUrl } from '../../services/apiClient';
import { timeAgo, formatViews } from '../../utils/date';
import './article-card.css';

/**
 * variant:
 *  - "featured"   large hero card with big image + headline overlay-adjacent
 *  - "vertical"   standard grid card, image on top (default)
 *  - "horizontal" image left, content right — used in dense lists
 *  - "compact"    text-only row, optional small thumb — used in sidebars
 */
export default function ArticleCard({ article, variant = 'vertical', showExcerpt = true, rank }) {
  const { lang, t } = useLanguage();
  const title = lang === 'ur' ? article.titleUrdu : article.title;
  const excerpt = lang === 'ur' ? article.excerptUrdu : article.excerpt;
  const imageSrc = resolveMediaUrl(article.image);
  const to = `/article/${article.slug}`;

  return (
    <article className={`article-card article-card--${variant}`}>
      {typeof rank === 'number' && <span className="article-card__rank">{String(rank).padStart(2, '0')}</span>}

      {variant !== 'compact' && (
        <Link to={to} className="article-card__media" tabIndex={-1} aria-hidden="true">
          {imageSrc ? <img src={imageSrc} alt={article.imageAlt || title} loading="lazy" /> : null}
          {article.isBreaking && <span className="article-card__flag">{t.breakingLabel}</span>}
        </Link>
      )}

      <div className="article-card__body">
        <span className={`kicker ${article.isBreaking ? 'is-breaking' : ''}`}>
          {categoryLabel(article.category, lang)}
        </span>

        <h3 className={`article-card__title ${lang === 'ur' ? 'headline-ur' : ''}`}>
          <Link to={to}>{title}</Link>
        </h3>

        {showExcerpt && variant !== 'compact' && variant !== 'horizontal' && (
          <p className="article-card__excerpt">{excerpt}</p>
        )}

        <div className="meta-row article-card__meta">
          <span>{timeAgo(article.publishedAt, lang)}</span>
          <span aria-hidden="true">·</span>
          <span className="article-card__meta-item">
            <Eye size={12} aria-hidden="true" /> {formatViews(article.views)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="article-card__meta-item">
            <Clock size={12} aria-hidden="true" /> {article.readMinutes || 3} {t.minRead}
          </span>
        </div>
      </div>
    </article>
  );
}
