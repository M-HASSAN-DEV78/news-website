import { useLanguage } from '../../context/LanguageContext';
import TrendingList from '../news/TrendingList';
import './trending-sidebar.css';

export default function TrendingSidebar({ trending, popular }) {
  const { t } = useLanguage();

  return (
    <aside className="trending-sidebar" aria-label={t.trendingLabel}>
      {trending && trending.length > 0 && (
        <div className="trending-sidebar__panel">
          <h3 className="trending-sidebar__title">{t.trendingLabel}</h3>
          <TrendingList articles={trending.slice(0, 5)} />
        </div>
      )}
      {popular && popular.length > 0 && (
        <div className="trending-sidebar__panel">
          <h3 className="trending-sidebar__title">{t.popularLabel}</h3>
          <TrendingList articles={popular.slice(0, 5)} />
        </div>
      )}
    </aside>
  );
}
