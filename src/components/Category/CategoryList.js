import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useLanguage } from '../../context/languageContext';
import { featuredCategories } from '../../utils/recipeHighlights';
import './Category.scss';

const tones = ['peach', 'gold', 'blue', 'green', 'pink', 'cream'];

export default function CategoryList({ categories }) {
  const [showAll, setShowAll] = useState(false);
  const { t, categoryName } = useLanguage();
  const moreCategories = categories.filter(
    (category) => !featuredCategories.some(({ strCategory }) => strCategory === category.strCategory)
  );
  const visibleCategories = showAll ? [...featuredCategories, ...moreCategories] : featuredCategories;

  return (
    <section className="section container" id="categories" aria-labelledby="category-title">
      <div className="section-heading category-heading">
        <div>
          <h2 id="category-title">{t('exploreCategories')}</h2>
          <p>{t('categoryDescription')}</p>
        </div>
        {moreCategories.length > 0 && (
          <button
            type="button"
            className="category-toggle"
            aria-expanded={showAll}
            aria-controls="category-grid"
            onClick={() => setShowAll(!showAll)}
          >
            {t(showAll ? 'showFewerCategories' : 'viewAllCategories')}
            {showAll ? <FiChevronUp aria-hidden="true" /> : <FiChevronDown aria-hidden="true" />}
          </button>
        )}
      </div>
      <div className="category-grid" id="category-grid">
        {visibleCategories.map(({ idCategory, strCategory, strCategoryThumb }, index) => (
          <Link key={idCategory} to={`/meal/category/${encodeURIComponent(strCategory)}`} className="category-card">
            <div className={`category-image category-image--${tones[index % tones.length]}`}>
              <img src={strCategoryThumb} alt="" loading={index >= featuredCategories.length ? 'lazy' : 'eager'} width="320" height="200" />
            </div>
            <div className="category-label">
              <h3>{categoryName(strCategory)}</h3>
              <FiArrowRight size={17} aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
