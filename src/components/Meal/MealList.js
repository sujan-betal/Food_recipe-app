import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../../context/languageContext';
import Loader from '../Loader/Loader';
import './Meal.scss';

export default function MealList({ meals }) {
  const { categoryName, areaName, mealTitle, catalogPending } = useLanguage();

  if (catalogPending) return <Loader message="loadingTranslation" />;

  return (
    <div className="recipe-grid">
      {meals.map(({ idMeal, strMeal, strArea, strCategory, strMealThumb }) => (
        <Link className="recipe-card" to={`/meal/${idMeal}`} key={idMeal}>
          <div className="recipe-card-photo">
            <img src={strMealThumb} alt="" loading="lazy" />
            {strCategory && <span className="recipe-card-category">{categoryName(strCategory)}</span>}
          </div>
          <div className="recipe-card-info">
            <div>
              {strArea && <p className="eyebrow">{areaName(strArea)}</p>}
              <h3>{mealTitle({ idMeal, strMeal })}</h3>
            </div>
            <span className="recipe-card-arrow"><FiArrowUpRight size={18} aria-hidden="true" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
