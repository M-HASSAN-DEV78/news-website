import { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { subscribeToNewsletter } from '../../services/articleService';
import './newsletter-section.css';

export default function NewsletterSection() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | done

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    const res = await subscribeToNewsletter(email);
    setStatus(res.ok ? 'done' : 'idle');
  };

  return (
    <section className="newsletter-section">
      <div className="container newsletter-section__inner">
        <Mail size={26} strokeWidth={1.5} className="newsletter-section__icon" aria-hidden="true" />
        <div className="newsletter-section__copy">
          <h2>{t.newsletterTitle}</h2>
          <p>{t.newsletterSub}</p>
        </div>

        {status === 'done' ? (
          <p className="newsletter-section__success"><Check size={18} /> Subscribed</p>
        ) : (
          <form onSubmit={handleSubmit} className="newsletter-section__form">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              aria-label={t.emailPlaceholder}
            />
            <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
              {status === 'loading' ? '…' : t.newsletterCta}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
