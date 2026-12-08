import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { startFetchMealByCategory } from '../../actions/mealsActions';
import { useMealContext } from '../../context/mealContext';
import { useLanguage } from '../../context/languageContext';
import { featuredCategories } from '../../utils/recipeHighlights';
import { isBeefCategory } from '../../utils/recipeVisibility';
import Loader from '../../components/Loader/Loader';
import MealList from '../../components/Meal/MealList';
import NotFound from '../../components/NotFound/NotFound';
import './CategoryPage.scss';

export default function CategoryPage() {
  const { name } = useParams();
  const excluded = isBeefCategory(name);
  const { categories, categoryMeals, categoryMealsName, categoryMealsLoading, categoryMealsError, dispatch } = useMealContext();
  const category = categories.find(({ strCategory }) => strCategory === name);
  const { language, t, categoryName, categoryDescription, catalogPending } = useLanguage();
  const title = categoryName(name);
  const thumbnail = featuredCategories.find(({ strCategory }) => strCategory === name)?.strCategoryThumb
    || category?.strCategoryThumb;

  useEffect(() => {
    if (excluded) return;

    const controller = new AbortController();
    startFetchMealByCategory(dispatch, name, controller.signal);
    return () => controller.abort();
  }, [dispatch, excluded, name]);

  if (excluded) return <Navigate to="/#categories" replace />;

  const loading = categoryMealsLoading || categoryMealsName !== name;
  const description = catalogPending ? '' : categoryDescription(category);

  return (
    <main className="page-shell container" id="main-content" tabIndex={-1}>
      <nav className="breadcrumb" aria-label={t('breadcrumb')}>
        <Link to="/">{t('home')}</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <Link to="/#categories">{t('categories')}</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{title}</span>
      </nav>
      <header className="category-banner">
        <div>
          <p className="eyebrow">{t('recipeCategory')}</p>
          <h1>{title}</h1>
          {description && (
            <details>
              <summary>{t('aboutCategory', language === 'en' ? title.toLowerCase() : title)}</summary>
              <p>{description}</p>
            </details>
          )}
        </div>
        {thumbnail && <img src={thumbnail} alt="" width="320" height="200" />}
      </header>
      <section className="category-results" aria-labelledby="category-results-title">
        <div className="section-heading"><h2 id="category-results-title">{t('recipes')}</h2></div>
        {loading ? <Loader /> : categoryMeals?.length ? <MealList meals={categoryMeals} /> : (
          <NotFound
            title={t(categoryMealsError ? 'categoryError' : 'noRecipes')}
            message={t(categoryMealsError ? 'tryAgain' : 'tryAnotherCategory')}
          >
            <Link to="/#categories">{t('exploreCategories')}</Link>
          </NotFound>
        )}
      </section>
    </main>
  );
}
