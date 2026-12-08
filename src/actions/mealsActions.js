import axios from '../api/axios';
import {
  FETCH_CATEGORY_BEGIN,
  FETCH_CATEGORY_ERROR,
  FETCH_CATEGORY_MEALS_BEGIN,
  FETCH_CATEGORY_MEALS_ERROR,
  FETCH_CATEGORY_MEALS_SUCCESS,
  FETCH_CATEGORY_SUCCESS,
  FETCH_MEALS_BEGIN,
  FETCH_MEALS_ERROR,
  FETCH_MEALS_SUCCESS,
  FETCH_SINGLE_MEAL_BEGIN,
  FETCH_SINGLE_MEAL_ERROR,
  FETCH_SINGLE_MEAL_SUCCESS
} from './actions';
import { CATEGORIES_URL, MEAL_CATEGORIES_URL, MEAL_SINGLE_URL, SEARCH_URL } from '../utils/constants';
import { findBengaliRecipes, loadBengaliCatalog } from '../locales/catalog';
import { bengaliCategories } from '../locales/messages';
import { availableRecipe, isBeefCategory, isExcludedMealId } from '../utils/recipeVisibility';

async function fetchAvailableMeal(id, signal) {
  if (isExcludedMealId(id)) return null;

  const { data } = await axios.get(`${MEAL_SINGLE_URL}${encodeURIComponent(id)}`, { signal });
  return availableRecipe(data.meals?.[0]);
}

export async function startFetchCategories(dispatch) {
  dispatch({ type: FETCH_CATEGORY_BEGIN });

  try {
    const { data } = await axios.get(CATEGORIES_URL);
    const categories = (data.categories || []).filter(({ strCategory }) => !isBeefCategory(strCategory));
    dispatch({ type: FETCH_CATEGORY_SUCCESS, payload: categories });
  } catch {
    dispatch({ type: FETCH_CATEGORY_ERROR });
  }
}

export async function startFetchSingleMeal(dispatch, id, signal) {
  dispatch({ type: FETCH_SINGLE_MEAL_BEGIN, payload: id });

  try {
    const meal = await fetchAvailableMeal(id, signal);
    if (!signal?.aborted) dispatch({ type: FETCH_SINGLE_MEAL_SUCCESS, payload: meal ? [meal] : [] });
  } catch {
    if (!signal?.aborted) dispatch({ type: FETCH_SINGLE_MEAL_ERROR });
  }
}

export async function startFetchMealByCategory(dispatch, category, signal) {
  dispatch({ type: FETCH_CATEGORY_MEALS_BEGIN, payload: category });

  if (isBeefCategory(category)) {
    dispatch({ type: FETCH_CATEGORY_MEALS_SUCCESS, payload: [] });
    return;
  }

  try {
    const [{ data }, catalog] = await Promise.all([
      axios.get(`${MEAL_CATEGORIES_URL}${encodeURIComponent(category)}`, { signal }),
      loadBengaliCatalog()
    ]);
    const candidates = (data.meals || []).map(availableRecipe).filter(Boolean);

    // Category results omit ingredients. Verify full recipes added since the catalog was translated.
    const meals = await Promise.all(candidates.map(async (meal) => {
      if (catalog.titles.has(meal.idMeal)) return meal;
      try {
        return (await fetchAvailableMeal(meal.idMeal, signal)) ? meal : null;
      } catch {
        return null;
      }
    }));
    if (!signal?.aborted) dispatch({ type: FETCH_CATEGORY_MEALS_SUCCESS, payload: meals.filter(Boolean) });
  } catch {
    if (!signal?.aborted) dispatch({ type: FETCH_CATEGORY_MEALS_ERROR });
  }
}

export async function startFetchMealsBySearch(dispatch, searchTerm, signal) {
  dispatch({ type: FETCH_MEALS_BEGIN, payload: searchTerm });

  try {
    const meals = /[\u0980-\u09FF]/.test(searchTerm)
      ? await findBengaliRecipes(searchTerm, bengaliCategories)
      : (await axios.get(`${SEARCH_URL}${encodeURIComponent(searchTerm)}`, { signal })).data.meals;
    const visibleMeals = (meals || []).map(availableRecipe).filter(Boolean);
    if (!signal?.aborted) dispatch({ type: FETCH_MEALS_SUCCESS, payload: visibleMeals });
  } catch {
    if (!signal?.aborted) dispatch({ type: FETCH_MEALS_ERROR });
  }
}
