import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import './Header.scss';

export default function SearchForm({ initialQuery = '' }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const { t } = useLanguage();

  function handleSubmit(event) {
    event.preventDefault();
    const term = query.trim();

    if (term) {
      const params = new URLSearchParams({ q: term });
      navigate({ pathname: '/', search: params.toString(), hash: 'search-results' });
    }
  }

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <FiSearch className="search-icon" size={20} aria-hidden="true" />
      <input
        type="search"
        name="q"
        aria-label={t('searchRecipes')}
        placeholder={t('findRecipe')}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        required
      />
      <button type="submit">{t('search')}</button>
    </form>
  );
}
