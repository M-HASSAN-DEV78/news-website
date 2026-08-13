import ArticleCard from '../news/ArticleCard';
import { HeroSkeleton } from '../common/Skeletons';
import './hero-section.css';

export default function HeroSection({ featured, isLoading }) {
  if (isLoading) {
    return (
      <section className="section hero-section">
        <div className="container"><HeroSkeleton /></div>
      </section>
    );
  }

  if (!featured || featured.length === 0) return null;

  const [main, ...rest] = featured;
  const secondary = rest.slice(0, 4);

  return (
    <section className="section hero-section">
      <div className="container hero-section__grid">
        <div className="hero-section__main">
          <ArticleCard article={main} variant="featured" />
        </div>
        <div className="hero-section__side">
          {secondary.map((article) => (
            <ArticleCard key={article.id} article={article} variant="horizontal" />
          ))}
        </div>
      </div>
    </section>
  );
}
