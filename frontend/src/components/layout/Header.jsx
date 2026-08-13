import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search as SearchIcon } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAsync } from '../../hooks/useAsync';
import { fetchCategories } from '../../services/articleService';
import { CATEGORIES } from '../../data/categories';
import LanguageSwitcher from './LanguageSwitcher';
import SearchBar from './SearchBar';
import MobileMenu from './MobileMenu';
import './header.css';

const PRIMARY_SLUGS = ['pakistan', 'international', 'politics', 'business', 'sports', 'gaming', 'technology', 'entertainment'];

export default function Header() {
  const { t, lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { data: categories } = useAsync(fetchCategories, []);

  const categoryList = Array.isArray(categories) && categories.length > 0 ? categories : CATEGORIES;

  const today = new Date();
  const dateLabel = new Intl.DateTimeFormat(lang === 'ur' ? 'ur-PK' : 'en-PK', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  }).format(today);

  return (
    <header className="site-header">
      <div className="site-header__utility">
        <div className="container site-header__utility-inner">
          <span className="site-header__date">{dateLabel}</span>
          <LanguageSwitcher compact />
        </div>
      </div>

      <div className="site-header__main">
        <div className="container site-header__main-inner">
          <button
            className="site-header__icon-btn site-header__menu-btn"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="site-header__brand">
            <span className={lang === 'ur' ? 'headline-ur' : ''}>{t.brand}</span>
            <span className="site-header__brand-tag">{t.brandTag}</span>
          </Link>

          <div className="site-header__search-desktop">
            <SearchBar />
          </div>

          <button
            className="site-header__icon-btn site-header__search-btn"
            aria-label="Open search"
            onClick={() => setMobileSearchOpen((v) => !v)}
          >
            <SearchIcon size={20} />
          </button>
        </div>
        {mobileSearchOpen && (
          <div className="container site-header__search-mobile">
            <SearchBar autoFocus onSubmit={() => setMobileSearchOpen(false)} />
          </div>
        )}
      </div>

      <nav className="site-header__nav" aria-label="Primary">
        <div className="container site-header__nav-inner">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'is-active' : ''}>
            {t.nav.home}
          </NavLink>
          {PRIMARY_SLUGS.map((slug) => {
            const cat = categoryList.find((c) => c.slug === slug);
            if (!cat) return null;
            return (
              <NavLink key={slug} to={`/category/${slug}`} className={({ isActive }) => isActive ? 'is-active' : ''}>
                {lang === 'ur' ? cat.ur || cat.nameUrdu || cat.en : cat.en || cat.name}
              </NavLink>
            );
          })}
          <NavLink to="/category/trending" className={({ isActive }) => `site-header__trending-link ${isActive ? 'is-active' : ''}`}>
            {t.nav.trending}
          </NavLink>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
