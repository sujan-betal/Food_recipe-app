import excludedIds from './excludedMealIds.json';

const excludedMeals = new Set(excludedIds);
const beefTerms = /\b(?:beef|veal|ox[- ]?(?:tails?|cheeks?|tongue)|bresaola|pastrami|brisket|rib[- ]?eyes?|sirloin|skirty steak|steak mince|(?:flank|hanger|rump|chuck|round) steak|(?:fillet of|minced) steak)\b/i;

function nameProduce(text) {
  return text?.replace(/\bbeef(?:steak)?[- ]+(tomato(?:es)?)\b/gi, 'large $1');
}

function cookingInstructions({ idMeal, strInstructions }) {
  const instructions = nameProduce(strInstructions);

  // These recipes also work with the non-beef broth listed in the original.
  if (idMeal === '53439') return instructions?.replace(/chicken or beef broth/gi, 'chicken broth');
  if (idMeal === '53124') return instructions?.replace(/either vegetable or beef broth/gi, 'vegetable broth');

  return instructions;
}

export function isBeefCategory(category = '') {
  return /^(?:beef|গরুর মাংস|গরুর গোশত|ব[িী]ফ)$/iu.test(category.trim());
}

export function isExcludedMealId(id) {
  return excludedMeals.has(String(id));
}

export function availableRecipe(meal) {
  if (!meal || isExcludedMealId(meal.idMeal) || isBeefCategory(meal.strCategory ?? '')) {
    return null;
  }

  const recipe = {
    ...meal,
    strMeal: nameProduce(meal.strMeal),
    strInstructions: cookingInstructions(meal)
  };

  const descriptions = [recipe.strMeal, recipe.strInstructions, recipe.strTags];
  if (descriptions.some((text) => beefTerms.test(text || ''))) {
    return null;
  }

  for (const [field, value] of Object.entries(meal)) {
    if (!field.startsWith('strIngredient') || !value) continue;
    const ingredient = nameProduce(value);
    if (beefTerms.test(ingredient)) return null;
    recipe[field] = ingredient;
  }

  return recipe;
}
