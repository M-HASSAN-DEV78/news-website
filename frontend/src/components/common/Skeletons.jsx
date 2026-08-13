import './skeletons.css';

export function CardSkeleton({ variant = 'vertical' }) {
  if (variant === 'horizontal') {
    return (
      <div className="card-skeleton card-skeleton--horizontal">
        <div className="skeleton card-skeleton__thumb" />
        <div className="card-skeleton__lines">
          <div className="skeleton card-skeleton__line card-skeleton__line--kicker" />
          <div className="skeleton card-skeleton__line" />
          <div className="skeleton card-skeleton__line card-skeleton__line--short" />
        </div>
      </div>
    );
  }
  return (
    <div className="card-skeleton">
      <div className="skeleton card-skeleton__image" />
      <div className="card-skeleton__lines">
        <div className="skeleton card-skeleton__line card-skeleton__line--kicker" />
        <div className="skeleton card-skeleton__line" />
        <div className="skeleton card-skeleton__line card-skeleton__line--short" />
      </div>
    </div>
  );
}

export function CardSkeletonGrid({ count = 6, variant = 'vertical' }) {
  return (
    <div className="card-skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} variant={variant} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="hero-skeleton">
      <div className="skeleton hero-skeleton__main" />
      <div className="hero-skeleton__side">
        <div className="skeleton hero-skeleton__item" />
        <div className="skeleton hero-skeleton__item" />
      </div>
    </div>
  );
}

export function ArticleBodySkeleton() {
  return (
    <div className="article-skeleton">
      <div className="skeleton article-skeleton__title" />
      <div className="skeleton article-skeleton__title article-skeleton__title--short" />
      <div className="skeleton article-skeleton__hero" />
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton article-skeleton__line" />
      ))}
    </div>
  );
}
