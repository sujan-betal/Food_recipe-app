import { Link, useLocation } from 'react-router-dom';
import { FiGlobe, FiMenu } from 'react-icons/fi';
import { useLanguage } from '../../context/languageContext';
import { useSidebarContext } from '../../context/sidebarContext';

export default function Navbar() {
  const { openSidebar, isSidebarOpen } = useSidebarContext();
  const { language, setLanguage, t } = useLanguage();
  const { pathname, hash } = useLocation();
  const onHome = pathname === '/';

  return (
    <nav className="navbar container" aria-label={t('mainNavigation')}>
      <Link to="/" className="navbar-brand">
        <img className="brand-icon" src={`${process.env.PUBLIC_URL}/flavor-burst.png`} alt="" width="38" height="38" />
        <span>{t('brandFirst')} <span className="brand-accent">{t('brandLast')}</span></span>
      </Link>
      <div className="navbar-links">
        <Link to="/" aria-current={onHome && !hash ? 'page' : undefined}>{t('home')}</Link>
        <Link to="/#categories" aria-current={onHome && hash === '#categories' ? 'location' : undefined}>{t('categories')}</Link>
        <Link to="/#recipe-ideas" aria-current={onHome && hash === '#recipe-ideas' ? 'location' : undefined}>{t('recipeIdeas')}</Link>
      </div>
      <div className="navbar-actions">
        <label className="language-switch">
          <FiGlobe size={16} aria-hidden="true" />
          <select aria-label={t('language')} value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="en" lang="en">English</option>
            <option value="bn" lang="bn">বাংলা</option>
          </select>
        </label>
        <button
          type="button"
          className="menu-button"
          aria-label={t('browseRecipes')}
          aria-haspopup="dialog"
          aria-expanded={isSidebarOpen}
          aria-controls="recipe-menu"
          onClick={openSidebar}
        >
          <FiMenu size={18} aria-hidden="true" />
          <span>{t('browse')}</span>
        </button>
      </div>
    </nav>
  );
}
