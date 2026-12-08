import chicken from '../assets/images/categories/chicken.png';
import pasta from '../assets/images/categories/pasta.png';
import seafood from '../assets/images/categories/seafood.png';
import vegetarian from '../assets/images/categories/vegetarian.png';
import dessert from '../assets/images/categories/dessert.png';
import breakfast from '../assets/images/categories/breakfast.png';
import teriyaki from '../assets/images/recipes/52772.jpg';
import ribollita from '../assets/images/recipes/52811.jpg';
import pancakes from '../assets/images/recipes/52855.jpg';
import arrabbiata from '../assets/images/arrabbiata-hero.jpg';

export const featuredCategories = [
  { idCategory: '2', strCategory: 'Chicken', strCategoryThumb: chicken },
  { idCategory: '6', strCategory: 'Pasta', strCategoryThumb: pasta },
  { idCategory: '8', strCategory: 'Seafood', strCategoryThumb: seafood },
  { idCategory: '12', strCategory: 'Vegetarian', strCategoryThumb: vegetarian },
  { idCategory: '3', strCategory: 'Dessert', strCategoryThumb: dessert },
  { idCategory: '13', strCategory: 'Breakfast', strCategoryThumb: breakfast }
];

export const featuredRecipe = {
  idMeal: '52771',
  strMeal: 'Spicy Arrabiata Penne',
  strMealThumb: arrabbiata
};

export const recipeIdeas = [
  {
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken Casserole',
    strCategory: 'Chicken',
    strArea: 'Japanese',
    strMealThumb: teriyaki
  },
  {
    idMeal: '52811',
    strMeal: 'Ribollita',
    strCategory: 'Vegetarian',
    strArea: 'Italian',
    strMealThumb: ribollita
  },
  {
    idMeal: '52855',
    strMeal: 'Banana Pancakes',
    strCategory: 'Dessert',
    strArea: 'United States',
    strMealThumb: pancakes
  }
];
