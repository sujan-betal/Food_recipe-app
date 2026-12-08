import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { loadBengaliCatalog } from '../locales/catalog';
import { bengaliAreas, bengaliCategories, bengaliFeaturedTitles, messages } from '../locales/messages';

const LanguageContext = createContext();
const storageKey = 'flavor-burst-language';

function getSavedLanguage() {
  try {
    return localStorage.getItem(storageKey) === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getSavedLanguage);
  const [catalog, setCatalog] = useState(null);
  const [catalogError, setCatalogError] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = messages[language].pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', messages[language].pageDescription);

    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Keep the selected language for the current session when storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    if (language !== 'bn' || catalog) return;

    let active = true;
    setCatalogError(false);
    loadBengaliCatalog().then((result) => {
      if (active) setCatalog(result);
    }).catch(() => {
      if (active) setCatalogError(true);
    });

    return () => { active = false; };
  }, [language, catalog]);

  const t = useCallback((key, value) => {
    const message = messages[language][key];
    return value === undefined ? message : message.replace('{value}', () => value);
  }, [language]);

  const categoryName = useCallback((name) => (
    language === 'bn' && Object.hasOwn(bengaliCategories, name) ? bengaliCategories[name] : name
  ), [language]);

  function mealTitle({ idMeal, strMeal }) {
    if (language !== 'bn') return strMeal;
    return bengaliFeaturedTitles[idMeal] || catalog?.titles.get(idMeal) || strMeal;
  }

  function areaName(name) {
    return language === 'bn' && Object.hasOwn(bengaliAreas, name) ? bengaliAreas[name] : name;
  }

  function categoryDescription(category) {
    if (language !== 'bn') return category?.strCategoryDescription;
    return catalog?.categoryDescriptions[category?.strCategory] || category?.strCategoryDescription;
  }

  const catalogPending = language === 'bn' && !catalog && !catalogError;

  return (
    <LanguageContext.Provider value={{
      language, setLanguage, t, categoryName, mealTitle, areaName, categoryDescription, catalogPending
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
