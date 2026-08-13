import { useParams } from 'react-router-dom';
import { User, Calendar, RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAsync } from '../hooks/useAsync';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  fetchArticleBySlug,
  fetchRelatedArticles,
  fetchTrendingArticles,
  fetchPopularArticles,
} from '../services/articleService';
import { categoryLabel } from '../data/categories';
import { resolveMediaUrl } from '../services/apiClient';
import { formatDateTime, formatViews } from '../utils/date';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ShareButtons from '../components/common/ShareButtons';
import ArticleCard from '../components/news/ArticleCard';
import TrendingSidebar from '../components/sections/TrendingSidebar';
import { ArticleBodySkeleton } from '../components/common/Skeletons';
import NotFoundPage from './NotFoundPage';
import './article-page.css';

export default function ArticlePage() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const { data: article, isLoading, error } = useAsync(() => fetchArticleBySlug(slug), [slug]);
  const { data: related } = useAsync(
    () => (article ? fetchRelatedArticles(article, 4) : Promise.resolve([])),
    [article?.id]
  );
  const { data: trending } = useAsync(fetchTrendingArticles, []);
  const { data: popular } = useAsync(fetchPopularArticles, []);

  useDocumentMeta(
    article ? (lang === 'ur' ? article.titleUrdu : article.title) : t.articleNotFound,
    article ? (lang === 'ur' ? article.excerptUrdu : article.excerpt) : undefined
  );

  if (isLoading) {
    return (
      <div className="container article-page__loading">
        <ArticleBodySkeleton />
      </div>
    );
  }

  if (error || !article) {
    return <NotFoundPage variant="article" />;
  }

  const title = lang === 'ur' ? article.titleUrdu || article.title : article.title;
  const bodyParagraphs = (lang === 'ur' ? article.contentUrdu : article.content) || [];
  const authorBio = lang === 'ur' ? article.authorBioUrdu : article.authorBio;
  const caption = lang === 'ur' ? article.imageCaptionUrdu : article.imageCaption;
  const imageSrc = resolveMediaUrl(article.image);

  return (
    <div className="article-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: categoryLabel(article.category, lang), to: `/category/${article.category}` },
            { label: title },
          ]}
        />
      </div>

      <div className="container article-page__grid">
        <article className="article-page__main">
          <span className={`kicker ${article.isBreaking ? 'is-breaking' : ''}`}>
            {categoryLabel(article.category, lang)}
          </span>

          <h1 className={`article-page__title ${lang === 'ur' ? 'headline-ur' : ''}`}>{title}</h1>

          <div className="article-page__byline">
            <span className="article-page__byline-item">
              <User size={14} aria-hidden="true" /> {t.by} {article.author}
            </span>
            <span className="article-page__byline-item">
              <Calendar size={14} aria-hidden="true" /> {t.published} {formatDateTime(article.publishedAt, lang)}
            </span>
            {article.updatedAt !== article.publishedAt && (
              <span className="article-page__byline-item">
                <RefreshCw size={14} aria-hidden="true" /> {t.updated} {formatDateTime(article.updatedAt, lang)}
              </span>
            )}
            <span className="article-page__byline-item">{formatViews(article.views)} {t.viewsLabel}</span>
          </div>

          <figure className="article-page__figure">
            {imageSrc ? <img src={imageSrc} alt={article.imageAlt || title} /> : null}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>

          <div className={`article-page__body ${lang === 'ur' ? 'lang-ur' : ''}`}>
            {bodyParagraphs.length > 0 ? bodyParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            )) : (
              <p>{lang === 'ur' ? article.excerptUrdu || article.excerpt : article.excerpt}</p>
            )}
          </div>

          <ShareButtons title={title} />

          {article.tags && article.tags.length > 0 && (
            <div className="article-page__tags">
              <span className="article-page__tags-label">{t.tags}</span>
              {article.tags.map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>
          )}

          <div className="article-page__author-card">
            <div className="article-page__author-avatar" aria-hidden="true">
              {article.author.split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </div>
            <div>
              <span className="article-page__author-label">{t.aboutAuthor}</span>
              <h3>{article.author}</h3>
              <p>{authorBio}</p>
            </div>
          </div>

          {related && related.length > 0 && (
            <section className="article-page__related">
              <h2 className="section-title">{t.relatedLabel}</h2>
              <div className="article-page__related-grid">
                {related.map((r) => (
                  <ArticleCard key={r.id} article={r} variant="vertical" showExcerpt={false} />
                ))}
              </div>
            </section>
          )}
        </article>

        <div className="article-page__sidebar">
          <TrendingSidebar trending={trending} popular={popular} />
        </div>
      </div>
    </div>
  );
}
