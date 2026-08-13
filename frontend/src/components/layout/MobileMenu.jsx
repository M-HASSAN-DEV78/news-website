import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAsync } from '../../hooks/useAsync';
import { fetchCategories } from '../../services/articleService';
import { CATEGORIES } from '../../data/categories';
import LanguageSwitcher from './LanguageSwitcher';
import SearchBar from './SearchBar';
import './mobile-menu.css';

export default function MobileMenu({ open, onClose }) {
  const { t, lang } = useLanguage();
  const { data: categories } = useAsync(fetchCategories, []);
  const categoryList = Array.isArray(categories) && categories.length > 0 ? categories : CATEGORIES;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="mobile-menu__backdrop" onClick={onClose} />
      <div className="mobile-menu__panel">
        <div className="mobile-menu__top">
          <LanguageSwitcher />
          <button className="mobile-menu__close" onClick={onClose} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="mobile-menu__search">
          <SearchBar onSubmit={(q) => { onClose(); if (q) window.location.assign(`/search?q=${encodeURIComponent(q)}`); }} />
        </div>

        <nav aria-label="Primary">
          <ul className="mobile-menu__list">
            <li><Link to="/" onClick={onClose}>{t.nav.home}</Link></li>
            {categoryList.map((cat) => (
              <li key={cat.slug}>
                <Link to={`/category/${cat.slug}`} onClick={onClose}>
                  {lang === 'ur' ? cat.ur || cat.nameUrdu || cat.en : cat.en || cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
