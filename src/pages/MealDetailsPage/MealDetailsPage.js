import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { startFetchSingleMeal } from '../../actions/mealsActions';
import { useMealContext } from '../../context/mealContext';
import { useLanguage } from '../../context/languageContext';
import Loader from '../../components/Loader/Loader';
import MealSingle from '../../components/Meal/MealSingle';
import NotFound from '../../components/NotFound/NotFound';

export default function MealDetailsPage() {
  const { id } = useParams();
  const { dispatch, meal, mealRequestId, mealLoading, mealError } = useMealContext();
  const { t } = useLanguage();

  useEffect(() => {
    const controller = new AbortController();
    startFetchSingleMeal(dispatch, id, controller.signal);
    return () => controller.abort();
  }, [dispatch, id]);

  const recipe = meal?.[0];

  return (
    <main className="page-shell" id="main-content" tabIndex={-1}>
      {mealLoading || mealRequestId !== id ? <Loader /> : recipe ? <MealSingle key={recipe.idMeal} meal={recipe} /> : (
        <div className="container">
          <NotFound
            title={t(mealError ? 'recipeError' : 'recipeNotFound')}
            message={t(mealError ? 'retryRecipe' : 'recipeMayHaveMoved')}
            headingLevel="h1"
          >
            <Link to="/">{t('backHome')}</Link>
          </NotFound>
        </div>
      )}
    </main>
  );
}
