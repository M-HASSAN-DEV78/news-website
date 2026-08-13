import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { categoryLabel } from '../../data/categories';
import { timeAgo } from '../../utils/date';
import './trending-list.css';

export default function TrendingList({ articles, layout = 'list' }) {
  const { lang } = useLanguage();

  return (
    <ol className={`trending-list trending-list--${layout}`}>
      {articles.map((article, i) => {
        const title = lang === 'ur' ? article.titleUrdu : article.title;
        return (
          <li key={article.id} className="trending-list__item">
            <span className="trending-list__rank">{i + 1}</span>
            <div className="trending-list__content">
              <span className="kicker">{categoryLabel(article.category, lang)}</span>
              <h4 className={lang === 'ur' ? 'headline-ur' : ''}>
                <Link to={`/article/${article.slug}`}>{title}</Link>
              </h4>
              <span className="trending-list__time">{timeAgo(article.publishedAt, lang)}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
