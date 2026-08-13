import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './search-bar.css';

export default function SearchBar({ autoFocus = false, initialValue = '', onSubmit, size = 'default' }) {
  const { t } = useLanguage();
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = value.trim();
    if (onSubmit) {
      onSubmit(q);
    } else if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <form className={`search-bar search-bar--${size}`} role="search" onSubmit={handleSubmit}>
      <Search size={17} strokeWidth={2} aria-hidden="true" />
      <label htmlFor="site-search" className="visually-hidden">{t.searchTitle}</label>
      <input
        id="site-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t.searchPlaceholder}
        autoFocus={autoFocus}
      />
      <button type="submit" className="visually-hidden">{t.searchTitle}</button>
    </form>
  );
}
