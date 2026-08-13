import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import BreakingTicker from './BreakingTicker';
import { useAsync } from '../../hooks/useAsync';
import { fetchBreakingNews } from '../../services/articleService';

export default function Layout() {
  const location = useLocation();
  const { data: breaking } = useAsync(fetchBreakingNews, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <BreakingTicker articles={breaking || []} />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
