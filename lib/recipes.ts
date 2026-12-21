// Author: M. Awais Riaz (FA23-BCS-060)
import data from "@/data/recipes.json";

export type Ingredient = {
  name: string;
  quantity: number | null; // null means "to taste", so it is not scaled
  unit: string;
};

export type Recipe = {
  id: string;
  title: string;
  category: string;
  description: string;
  minutes: number;
  servings: number;
  ingredients: Ingredient[];
  steps: string[];
};

const recipes: Recipe[] = data;

export function getRecipes() {
  return recipes;
}

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === id);
}

// The id comes from an environment variable. If it is missing or wrong
// we show the first recipe instead of breaking the home page.
export function getRecipeOfTheDay() {
  return getRecipe(process.env.RECIPE_OF_THE_DAY ?? "") ?? recipes[0];
}
