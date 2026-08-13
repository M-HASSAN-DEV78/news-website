import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import Breadcrumbs from '../components/common/Breadcrumbs';
import './static-page.css';
import './contact-page.css';

const COPY = {
  en: {
    title: 'Contact Us',
    lead: 'Tips, corrections, or feedback — we read everything that comes in.',
    nameLabel: 'Name', emailLabel: 'Email', messageLabel: 'Message', submit: 'Send message',
    sent: 'Thanks — your message has been noted.',
    NEWSROOM: 'NEWSROOM desk', tips: 'Story tips', general: 'General enquiries',
  },
  ur: {
    title: 'ہم سے رابطہ کریں',
    lead: 'خبر کی اطلاع، تصحیح یا رائے — ہم ہر پیغام پڑھتے ہیں۔',
    nameLabel: 'نام', emailLabel: 'ای میل', messageLabel: 'پیغام', submit: 'پیغام بھیجیں',
    sent: 'شکریہ — آپ کا پیغام موصول ہو گیا ہے۔',
    NEWSROOM: 'نیوز ڈیسک', tips: 'خبر کی اطلاع', general: 'عمومی رابطہ',
  },
};

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const c = COPY[lang];
  useDocumentMeta(c.title, c.lead);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="container static-page">
      <Breadcrumbs items={[{ label: t.contact }]} />
      <h1 className={lang === 'ur' ? 'headline-ur' : ''}>{c.title}</h1>
      <p className="static-page__lead">{c.lead}</p>

      <div className="contact-page__grid">
        <ul className="contact-page__info">
          <li><Mail size={16} aria-hidden="true" /> <span>tips@NEWSROOM.example</span> <em>{c.tips}</em></li>
          <li><Mail size={16} aria-hidden="true" /> <span>desk@NEWSROOM.example</span> <em>{c.NEWSROOM}</em></li>
          <li><Phone size={16} aria-hidden="true" /> <span>+92 21 000 0000</span> <em>{c.general}</em></li>
          <li><MapPin size={16} aria-hidden="true" /> <span>Karachi, Pakistan</span></li>
        </ul>

        {sent ? (
          <p className="contact-page__sent">{c.sent}</p>
        ) : (
          <form className="contact-page__form" onSubmit={handleSubmit}>
            <label>
              {c.nameLabel}
              <input type="text" required />
            </label>
            <label>
              {c.emailLabel}
              <input type="email" required />
            </label>
            <label>
              {c.messageLabel}
              <textarea rows={5} required />
            </label>
            <button type="submit" className="btn btn-primary">{c.submit}</button>
          </form>
        )}
      </div>
    </div>
  );
}
