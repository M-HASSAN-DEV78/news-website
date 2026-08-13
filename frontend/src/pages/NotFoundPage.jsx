import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './not-found-page.css';

export default function NotFoundPage({ variant = 'page' }) {
  const { t } = useLanguage();
  useDocumentMeta(t['404title']);

  const title = variant === 'article' ? t.articleNotFound
    : variant === 'category' ? t.categoryNotFound
    : t['404title'];

  return (
    <div className="container not-found-page">
      <Compass size={40} strokeWidth={1.25} aria-hidden="true" />
      <h1>{title}</h1>
      <p>{t['404body']}</p>
      <Link to="/" className="btn btn-primary">{t.backHome}</Link>
    </div>
  );
}
