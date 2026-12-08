import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Home, MealDetails, Error, Category } from './pages';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import { useLanguage } from './context/languageContext';
import './App.scss';

function ScrollToPage() {
  const { hash, key } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (target) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, key]);

  return null;
}

function App() {
  const { t } = useLanguage();

  return (
    <BrowserRouter>
      <ScrollToPage />
      <a className="skip-link" href="#main-content">{t('skipContent')}</a>
      <Header />
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meal/:id" element={<MealDetails />} />
        <Route path="/meal/category/:name" element={<Category />} />
        <Route path="*" element={<Error />} />
      </Routes>
      <footer className="site-footer">
        <div className="container site-footer-inner">
          <Link to="/" className="footer-brand">{t('brandFirst')} {t('brandLast')}</Link>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
