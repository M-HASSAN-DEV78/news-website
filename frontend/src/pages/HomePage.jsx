import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useAsync } from '../hooks/useAsync';
import {
  fetchFeaturedArticles,
  fetchTrendingArticles,
  fetchPopularArticles,
  fetchLatestArticles,
  fetchArticlesByCategory,
} from '../services/articleService';
import HeroSection from '../components/sections/HeroSection';
import CategorySection from '../components/sections/CategorySection';
import TrendingSidebar from '../components/sections/TrendingSidebar';
import NewsletterSection from '../components/sections/NewsletterSection';
import ArticleCard from '../components/news/ArticleCard';
import { CardSkeletonGrid } from '../components/common/Skeletons';
import './home-page.css';

export default function HomePage() {
  const { t, lang } = useLanguage();
  useDocumentMeta(
    lang === 'ur' ? 'ہوم' : 'Home',
    lang === 'ur'
      ? 'پاکستان اور دنیا بھر کی تازہ ترین خبریں — سیاست، کاروبار، کھیل، ٹیکنالوجی اور مزید۔'
      : 'The latest news from Pakistan and around the world — politics, business, sports, technology and more.'
  );

  const { data: featured, isLoading: loadingFeatured } = useAsync(fetchFeaturedArticles, []);
  const { data: trending, isLoading: loadingTrending } = useAsync(fetchTrendingArticles, []);
  const { data: popular } = useAsync(fetchPopularArticles, []);
  const { data: latest, isLoading: loadingLatest } = useAsync(() => fetchLatestArticles(6), []);
  const { data: pakistan, isLoading: loadingPakistan } = useAsync(() => fetchArticlesByCategory('pakistan'), []);
  const { data: local } = useAsync(() => fetchArticlesByCategory('local'), []);
  const { data: sports, isLoading: loadingSports } = useAsync(() => fetchArticlesByCategory('sports'), []);
  const { data: business } = useAsync(() => fetchArticlesByCategory('business'), []);
  const { data: technology } = useAsync(() => fetchArticlesByCategory('technology'), []);
  const { data: entertainment } = useAsync(() => fetchArticlesByCategory('entertainment'), []);
  const { data: gaming } = useAsync(() => fetchArticlesByCategory('gaming'), []);
  const { data: international } = useAsync(() => fetchArticlesByCategory('international'), []);

  return (
    <>
      <HeroSection featured={featured || []} isLoading={loadingFeatured} />

      <section className="section home-page__trending-strip">
        <div className="container home-page__trending-strip-grid">
          <div className="home-page__latest">
            <div className="section-head">
              <h2 className="section-title">{t.latestLabel}</h2>
            </div>
            {loadingLatest ? (
              <CardSkeletonGrid count={4} variant="horizontal" />
            ) : (
              <div className="home-page__latest-list">
                {(latest || []).map((article) => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showExcerpt={false} />
                ))}
              </div>
            )}
          </div>
          <TrendingSidebar trending={loadingTrending ? [] : trending} popular={popular} />
        </div>
      </section>

      <CategorySection
        title={t.nav.pakistan}
        categorySlug="pakistan"
        articles={(pakistan || []).slice(0, 3)}
        isLoading={loadingPakistan}
      />

      <CategorySection
        title={t.nav.local}
        categorySlug="local"
        articles={(local || []).slice(0, 3)}
        isLoading={false}
      />

      <CategorySection
        title={t.nav.sports}
        categorySlug="sports"
        articles={(sports || []).slice(0, 3)}
        isLoading={loadingSports}
      />

      <CategorySection
        title={t.nav.business}
        categorySlug="business"
        articles={(business || []).slice(0, 3)}
        isLoading={false}
      />

      <CategorySection
        title={t.nav.technology}
        categorySlug="technology"
        articles={(technology || []).slice(0, 3)}
        isLoading={false}
      />

      <CategorySection
        title={t.nav.gaming}
        categorySlug="gaming"
        articles={(gaming || []).slice(0, 3)}
        isLoading={false}
      />

      <CategorySection
        title={t.nav.entertainment}
        categorySlug="entertainment"
        articles={(entertainment || []).slice(0, 3)}
        isLoading={false}
      />

      <CategorySection
        title={t.nav.international}
        categorySlug="international"
        articles={(international || []).slice(0, 3)}
        isLoading={false}
      />

      <NewsletterSection />
    </>
  );
}

