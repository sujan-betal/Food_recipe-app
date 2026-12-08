import { useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';
import { startFetchMealsBySearch } from '../../actions/mealsActions';
import { useLanguage } from '../../context/languageContext';
import { useMealContext } from '../../context/mealContext';
import { featuredRecipe, recipeIdeas } from '../../utils/recipeHighlights';
import CategoryList from '../../components/Category/CategoryList';
import SearchForm from '../../components/Header/SearchForm';
import Loader from '../../components/Loader/Loader';
import NotFound from '../../components/NotFound/NotFound';
import MealList from '../../components/Meal/MealList';
import './HomePage.scss';

const quickCategories = ['Chicken', 'Pasta', 'Dessert'];

export default function HomePage() {
  const [params] = useSearchParams();
  const { key: locationKey } = useLocation();
  const query = params.get('q')?.trim() || '';
  const { categories, dispatch, meals, mealsQuery, mealsLoading, mealsError } = useMealContext();
  const { t, categoryName, mealTitle } = useLanguage();

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    startFetchMealsBySearch(dispatch, query, controller.signal);
    return () => controller.abort();
  }, [dispatch, locationKey, query]);

  const searching = mealsQuery !== query || mealsLoading;

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><HiOutlineSparkles size={18} aria-hidden="true" /> {t('recipeFinder')}</p>
          <h1 id="hero-title">{t('heroTitle')}<br /><em>{t('heroSubtitle')}</em></h1>
          <p className="hero-description">{t('heroDescription')}</p>
          <SearchForm key={query} initialQuery={query} />
          <div className="quick-links">
            <span>{t('try')}</span>
            {quickCategories.map((category) => (
              <Link key={category} to={`/meal/category/${category}`}>{categoryName(category)}</Link>
            ))}
          </div>
        </div>
        <Link to={`/meal/${featuredRecipe.idMeal}`} className="hero-photo">
          <img src={featuredRecipe.strMealThumb} alt="" />
          <span className="featured-recipe">
            <span>
              <span className="eyebrow">{t('featuredRecipe')}</span>
              <strong>{mealTitle(featuredRecipe)}</strong>
            </span>
            <span className="featured-arrow"><FiArrowUpRight size={20} aria-hidden="true" /></span>
          </span>
        </Link>
      </section>

      {query && (
        <section className="section container" id="search-results" aria-labelledby="search-results-title">
          <div className="section-heading">
            <h2 id="search-results-title">{t('searchResults', query)}</h2>
          </div>
          {searching ? <Loader /> : mealsError ? (
            <NotFound title={t('searchError')} message={t('retrySearch')} />
          ) : meals?.length ? <MealList meals={meals} /> : (
            <NotFound title={t('noRecipes')} message={t('tryAnotherDish')} />
          )}
        </section>
      )}

      <CategoryList categories={categories} />

      <section className="section recipe-ideas" id="recipe-ideas" aria-labelledby="recipe-ideas-title">
        <div className="container">
          <div className="section-heading"><h2 id="recipe-ideas-title">{t('recipesToTry')}</h2></div>
          <MealList meals={recipeIdeas} />
        </div>
      </section>
    </main>
  );
}
