import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAsync } from '../hooks/useAsync';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { fetchArticlesByCategory, fetchTrendingArticles, fetchPopularArticles } from '../services/articleService';
import { getCategory, categoryLabel } from '../data/categories';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ArticleCard from '../components/news/ArticleCard';
import TrendingSidebar from '../components/sections/TrendingSidebar';
import Pagination from '../components/common/Pagination';
import StateMessage from '../components/common/StateMessage';
import { CardSkeletonGrid } from '../components/common/Skeletons';
import NotFoundPage from './NotFoundPage';
import './category-page.css';

const PAGE_SIZE = 6;

export default function CategoryPage() {
  const { category } = useParams();
  const { t, lang } = useLanguage();
  const [page, setPage] = useState(1);

  const isTrendingView = category === 'trending';
  const categoryDef = isTrendingView ? { slug: 'trending' } : getCategory(category);

  const { data: articles, isLoading } = useAsync(
    () => (isTrendingView ? fetchTrendingArticles() : fetchArticlesByCategory(category)),
    [category]
  );
  const { data: trending } = useAsync(fetchTrendingArticles, []);
  const { data: popular } = useAsync(fetchPopularArticles, []);

  const label = isTrendingView ? t.nav.trending : categoryLabel(category, lang);

  useDocumentMeta(label, `${label} — NEWSROOM`);
  useEffect(() => { setPage(1); }, [category]);

  const total = articles?.length || 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageItems = useMemo(() => {
    if (!articles) return [];
    const start = (page - 1) * PAGE_SIZE;
    return articles.slice(start, start + PAGE_SIZE);
  }, [articles, page]);

  if (!categoryDef) {
    return <NotFoundPage variant="category" />;
  }

  const [featured, ...rest] = pageItems;

  return (
    <div className="category-page">
      <div className="container">
        <Breadcrumbs items={[{ label }]} />
        <h1 className={`category-page__title ${lang === 'ur' ? 'headline-ur' : ''}`}>{label}</h1>
      </div>

      <div className="container category-page__grid">
        <div className="category-page__main">
          {isLoading ? (
            <CardSkeletonGrid count={6} />
          ) : total === 0 ? (
            <StateMessage
              type="empty"
              title={t.noResults}
              body={t.noResultsSub}
            />
          ) : (
            <>
              {page === 1 && featured && (
                <div className="category-page__featured">
                  <ArticleCard article={featured} variant="featured" />
                </div>
              )}
              <div className="category-page__list">
                {(page === 1 ? rest : pageItems).map((article) => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" />
                ))}
              </div>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </>
          )}
        </div>

        <div className="category-page__sidebar">
          <TrendingSidebar trending={trending} popular={popular} />
        </div>
      </div>
    </div>
  );
}
