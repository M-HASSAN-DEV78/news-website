import { Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './language-switcher.css';

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div className={`lang-switcher ${compact ? 'lang-switcher--compact' : ''}`} role="group" aria-label="Language">
      <Languages size={15} strokeWidth={1.75} className="lang-switcher__icon" aria-hidden="true" />
      <button
        type="button"
        className={lang === 'en' ? 'is-active' : ''}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        English
      </button>
      <span className="lang-switcher__divider" aria-hidden="true">|</span>
      <button
        type="button"
        className={lang === 'ur' ? 'is-active' : ''}
        onClick={() => setLang('ur')}
        aria-pressed={lang === 'ur'}
      >
        اردو
      </button>
    </div>
  );
}
