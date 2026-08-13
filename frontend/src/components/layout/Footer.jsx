import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAsync } from '../../hooks/useAsync';
import { fetchCategories } from '../../services/articleService';
import { CATEGORIES } from '../../data/categories';
import SocialIcon from '../common/SocialIcon';
import './footer.css';

export default function Footer() {
  const { t, lang } = useLanguage();
  const { data: categories } = useAsync(fetchCategories, []);
  const year = new Date().getFullYear();
  const categoryList = Array.isArray(categories) && categories.length > 0 ? categories : CATEGORIES;

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand-col">
          <span className={`site-footer__brand ${lang === 'ur' ? 'headline-ur' : ''}`}>{t.brand}</span>
          <p className="site-footer__about">{t.footerAbout}</p>
          <div className="site-footer__social">
            <a href="https://www.facebook.com/p/Bolta-Balochistan-Media-61552574521940/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><SocialIcon name="facebook" size={16} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter"><SocialIcon name="x" size={16} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><SocialIcon name="instagram" size={16} /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><SocialIcon name="youtube" size={16} /></a>
          </div>
        </div>

        <div className="site-footer__col">
          <h5>{t.footerCategories}</h5>
          <ul>
            {categoryList.slice(0, 8).map((cat) => (
              <li key={cat.slug}>
                <Link to={`/category/${cat.slug}`}>{lang === 'ur' ? cat.ur || cat.nameUrdu || cat.en : cat.en || cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h5>{t.footerCompany}</h5>
          <ul>
            <li><Link to="/about">{t.about}</Link></li>
            <li><Link to="/contact">{t.contact}</Link></li>
            <li><a href="#careers">{t.careers}</a></li>
            <li><a href="#advertise">{t.advertise}</a></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h5>{t.footerLegal}</h5>
          <ul>
            <li><Link to="/privacy">{t.privacy}</Link></li>
            <li><Link to="/terms">{t.terms}</Link></li>
            <li><a href="#corrections">{t.corrections}</a></li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>{t.copyright.replace('{year}', year)}</p>
      </div>
    </footer>
  );
}
