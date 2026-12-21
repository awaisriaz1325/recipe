import type { Metadata } from "next";
import RecipeCard from "@/components/RecipeCard";
import { getRecipes } from "@/lib/recipes";

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  const recipes = getRecipes();
  const categories = [...new Set(recipes.map((recipe) => recipe.category))];

  return (
    <>
      <h1 className="text-3xl font-bold">Recipes by category</h1>
      <p className="mt-2 text-stone-600">
        Not sure what to cook? Start with the type of dish you want.
      </p>

      {/* Links that jump to a section on this page */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {categories.map((category) => (
          <li key={category}>
            <a
              href={`#${category.toLowerCase()}`}
              className="block rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-800 hover:bg-emerald-100"
            >
              {category}
            </a>
          </li>
        ))}
      </ul>

      {categories.map((category) => (
        <section
          key={category}
          id={category.toLowerCase()}
          className="mt-10 scroll-mt-6"
        >
          <h2 className="text-xl font-semibold">{category}</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recipes
              .filter((recipe) => recipe.category === category)
              .map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
