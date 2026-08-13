import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import ArticleCard from '../news/ArticleCard';
import { CardSkeletonGrid } from '../common/Skeletons';
import './category-section.css';

export default function CategorySection({ title, categorySlug, articles, isLoading, cardVariant = 'vertical', columns = 3 }) {
  const { t, isRtl } = useLanguage();
  const Arrow = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section className="section category-section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{title}</h2>
          {categorySlug && (
            <Link to={`/category/${categorySlug}`} className="see-all">
              {t.seeAll} <Arrow size={14} />
            </Link>
          )}
        </div>

        {isLoading ? (
          <CardSkeletonGrid count={columns} />
        ) : articles.length === 0 ? null : (
          <div className={`category-section__grid category-section__grid--${columns}`}>
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} variant={cardVariant} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
