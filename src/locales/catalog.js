let bengaliCatalog;

export function loadBengaliCatalog() {
  bengaliCatalog ??= import('./recipes.bn.json')
    .then(({ default: { meals, categoryDescriptions } }) => ({
      meals,
      categoryDescriptions,
      titles: new Map(meals.map(({ idMeal, title }) => [idMeal, title]))
    }))
    .catch((error) => {
      bengaliCatalog = undefined;
      throw error;
    });

  return bengaliCatalog;
}

export async function loadBengaliRecipe(id) {
  const { default: recipes } = await import('./recipeDetails.bn.json');
  return recipes[id];
}

function normalizeSearch(text) {
  return text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

export async function findBengaliRecipes(query, categoryNames) {
  const { meals } = await loadBengaliCatalog();
  const terms = normalizeSearch(query).split(' ');

  return meals.filter(({ title, strMeal, strCategory }) => {
    const category = categoryNames[strCategory] || '';
    const searchable = normalizeSearch(`${title} ${strMeal} ${category}`);
    return terms.every((term) => searchable.includes(term));
  });
}
