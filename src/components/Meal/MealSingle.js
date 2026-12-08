import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiChevronRight, FiPlay } from 'react-icons/fi';
import { useLanguage } from '../../context/languageContext';
import { loadBengaliRecipe } from '../../locales/catalog';
import { featuredRecipe } from '../../utils/recipeHighlights';
import Loader from '../Loader/Loader';
import './Meal.scss';

function originalRecipeContent(meal) {
  return {
    instructions: meal.strInstructions?.split(/\r?\n/).map((line) => line.trim()).filter(Boolean) || [],
    tags: meal.strTags?.split(',').map((tag) => tag.trim()).filter(Boolean) || [],
    ingredients: Array.from({ length: 20 }, (_, index) => ({
      name: meal[`strIngredient${index + 1}`]?.trim(),
      amount: meal[`strMeasure${index + 1}`]?.trim(),
      slot: index
    })).filter(({ name }) => name)
  };
}

export default function MealSingle({ meal }) {
  const { language, t, categoryName, areaName, mealTitle, catalogPending } = useLanguage();
  const [translation, setTranslation] = useState(undefined);

  useEffect(() => {
    if (language !== 'bn' || translation !== undefined) return;

    let active = true;
    loadBengaliRecipe(meal.idMeal).then((result) => {
      if (active) setTranslation(result ?? null);
    }).catch(() => {
      if (active) setTranslation(null);
    });

    return () => { active = false; };
  }, [language, meal.idMeal, translation]);

  if (language === 'bn' && (catalogPending || translation === undefined)) {
    return <Loader message="loadingTranslation" />;
  }

  const localized = language === 'bn' && translation;
  const { ingredients, instructions, tags } = localized || originalRecipeContent(meal);
  const recipeLanguage = localized ? 'bn' : 'en';
  const title = mealTitle(meal);
  const category = categoryName(meal.strCategory);
  const categoryLink = `/meal/category/${encodeURIComponent(meal.strCategory)}`;
  const source = /^https?:\/\//i.test(meal.strSource) ? meal.strSource : null;
  const video = /^https?:\/\//i.test(meal.strYoutube) ? meal.strYoutube : null;
  const thumbnail = meal.idMeal === featuredRecipe.idMeal ? featuredRecipe.strMealThumb : meal.strMealThumb;

  return (
    <article className="container">
      <nav className="breadcrumb" aria-label={t('breadcrumb')}>
        <Link to="/">{t('home')}</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <Link to={categoryLink}>{category}</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{title}</span>
      </nav>

      <header className="recipe-hero">
        <div className="recipe-hero-photo">
          <img src={thumbnail} alt={title} />
        </div>
        <div className="recipe-hero-copy">
          <p className="eyebrow">{[areaName(meal.strArea), category].filter(Boolean).join(' · ')}</p>
          <h1>{title}</h1>
          {tags.length > 0 && (
            <ul className="recipe-tags" aria-label={t('recipeTags')}>
              {tags.map((tag, index) => <li key={`${tag}-${index}`} lang={recipeLanguage}>{tag}</li>)}
            </ul>
          )}
          {(source || video) && (
            <div className="recipe-links">
              {source && <a href={source}>{t('originalRecipe')} <FiArrowUpRight aria-hidden="true" /></a>}
              {video && <a href={video}><FiPlay aria-hidden="true" /> {t('watchVideo')}</a>}
            </div>
          )}
        </div>
      </header>

      {language === 'bn' && !localized && (
        <p className="recipe-translation-notice" role="status">{t('translationUnavailable')}</p>
      )}
      <div className="recipe-body">
        <section className="recipe-ingredients" aria-labelledby="ingredients-title">
          <h2 id="ingredients-title">{t('ingredients')}</h2>
          {ingredients.length > 0 ? (
            <ul lang={recipeLanguage}>
              {ingredients.map(({ name, amount, slot }) => (
                <li key={slot}><span>{name}</span>{amount && <span className="ingredient-amount">{amount}</span>}</li>
              ))}
            </ul>
          ) : <p>{t('noIngredients')}</p>}
        </section>
        <section className="recipe-instructions" aria-labelledby="instructions-title">
          <h2 id="instructions-title">{t('instructions')}</h2>
          {instructions.length ? (
            instructions.map((line, index) => <p key={index} lang={recipeLanguage}>{line}</p>)
          ) : <p>{t('noInstructions')}</p>}
        </section>
      </div>
    </article>
  );
}
