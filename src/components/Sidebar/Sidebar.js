import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiArrowRight, FiX } from 'react-icons/fi';
import { useMealContext } from '../../context/mealContext';
import { useLanguage } from '../../context/languageContext';
import { useSidebarContext } from '../../context/sidebarContext';
import { featuredCategories } from '../../utils/recipeHighlights';
import './Sidebar.scss';

export default function Sidebar() {
  const { isSidebarOpen, closeSidebar } = useSidebarContext();
  const { categories } = useMealContext();
  const { t, categoryName } = useLanguage();
  const dialog = useRef(null);
  const recipeCategories = categories.length ? categories : featuredCategories;

  useEffect(() => {
    const panel = dialog.current;

    if (isSidebarOpen && !panel.open) {
      panel.showModal();
    } else if (!isSidebarOpen && panel.open) {
      panel.close();
    }
  }, [isSidebarOpen]);

  return (
    <dialog
      ref={dialog}
      className="sidebar"
      id="recipe-menu"
      aria-labelledby="sidebar-title"
      onCancel={(event) => {
        event.preventDefault();
        closeSidebar();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeSidebar();
      }}
    >
      <div className="sidebar-content">
        <header className="sidebar-heading">
          <h2 id="sidebar-title">{t('browseRecipes')}</h2>
          <button type="button" aria-label={t('closeMenu')} onClick={closeSidebar}>
            <FiX size={22} aria-hidden="true" />
          </button>
        </header>
        <nav aria-label={t('browseRecipes')}>
          <Link className="sidebar-ideas" to="/#recipe-ideas" onClick={closeSidebar}>
            {t('recipesToTry')} <FiArrowRight aria-hidden="true" />
          </Link>
          <h3 className="eyebrow">{t('categories')}</h3>
          <ul>
            {recipeCategories.map(({ idCategory, strCategory }) => (
              <li key={idCategory}>
                <NavLink to={`/meal/category/${encodeURIComponent(strCategory)}`} onClick={closeSidebar}>
                  {categoryName(strCategory)} <FiArrowRight size={16} aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </dialog>
  );
}
