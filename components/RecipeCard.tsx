import Link from "next/link";
import type { Recipe } from "@/lib/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="flex flex-col rounded-lg border border-stone-200 bg-white p-5 transition-colors hover:border-emerald-600"
    >
      <p className="text-sm font-medium text-emerald-700">{recipe.category}</p>
      <h3 className="mt-1 text-lg font-semibold">{recipe.title}</h3>
      <p className="mt-2 flex-1 text-sm text-stone-600">{recipe.description}</p>
      <p className="mt-4 text-sm text-stone-500">
        {recipe.minutes} min, serves {recipe.servings}
      </p>
    </Link>
  );
}
