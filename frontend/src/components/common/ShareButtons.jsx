import { Link2, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SocialIcon from './SocialIcon';
import './share-buttons.css';

export default function ShareButtons({ title, compact = false }) {
  const { t } = useLanguage();
  const url = typeof window !== 'undefined' ? window.location.href : '';

  const links = [
    { label: 'Facebook', icon: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: 'X', icon: 'x', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
    { label: 'LinkedIn', icon: 'linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: 'WhatsApp', icon: null, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];

  const handleCopy = () => {
    if (navigator?.clipboard) navigator.clipboard.writeText(url);
  };

  return (
    <div className={`share-buttons ${compact ? 'share-buttons--compact' : ''}`}>
      {!compact && <span className="share-buttons__label">{t.share}</span>}
      <ul>
        {links.map(({ label, icon, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`} className="share-buttons__btn">
              {icon ? <SocialIcon name={icon} size={16} /> : <Send size={16} strokeWidth={1.75} />}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={handleCopy} aria-label="Copy link" className="share-buttons__btn">
            <Link2 size={16} strokeWidth={1.75} />
          </button>
        </li>
      </ul>
    </div>
  );
}
