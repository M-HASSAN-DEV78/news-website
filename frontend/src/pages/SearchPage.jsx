import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { fetchSearchResults } from '../services/articleService';
import SearchBar from '../components/layout/SearchBar';
import ArticleCard from '../components/news/ArticleCard';
import StateMessage from '../components/common/StateMessage';
import { CardSkeletonGrid } from '../components/common/Skeletons';
import './search-page.css';

export default function SearchPage() {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useDocumentMeta(t.searchTitle, query ? `${t.searchResultsFor} "${query}"` : t.searchTitle);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    let active = true;
    setIsLoading(true);
    fetchSearchResults(query).then((data) => {
      if (active) {
        setResults(data);
        setIsLoading(false);
      }
    });
    return () => { active = false; };
  }, [query]);

  const handleSubmit = (q) => {
    setParams(q ? { q } : {});
  };

  return (
    <div className="container search-page">
      <h1 className="search-page__title">{t.searchTitle}</h1>
      <div className="search-page__bar">
        <SearchBar size="large" initialValue={query} onSubmit={handleSubmit} autoFocus={!query} />
      </div>

      {!query ? (
        <StateMessage type="empty" title={t.searchTitle} body={t.searchPlaceholder} />
      ) : isLoading ? (
        <CardSkeletonGrid count={6} variant="horizontal" />
      ) : results && results.length > 0 ? (
        <>
          <p className="search-page__count">
            {t.resultsCount.replace('{count}', results.length)} — {t.searchResultsFor} "{query}"
          </p>
          <div className="search-page__results">
            {results.map((article) => (
              <ArticleCard key={article.id} article={article} variant="horizontal" />
            ))}
          </div>
        </>
      ) : (
        <StateMessage type="no-results" title={t.noResults} body={t.noResultsSub} />
      )}
    </div>
  );
}
