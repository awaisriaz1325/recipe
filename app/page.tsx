import Link from "next/link";
import RecipeCard from "@/components/RecipeCard";
import { getRecipeOfTheDay, getRecipes } from "@/lib/recipes";

export default function HomePage() {
  const today = getRecipeOfTheDay();
  const others = getRecipes()
    .filter((recipe) => recipe.id !== today.id)
    .slice(0, 3);

  return (
    <>
      <h1 className="text-3xl font-bold sm:text-4xl">
        Simple Pakistani recipes for everyday cooking
      </h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        Pick a dish, set how many people you are cooking for, and the
        ingredient quantities are adjusted for you.
      </p>

      <section className="mt-8 rounded-lg bg-emerald-800 p-6 text-white sm:p-8">
        <p className="text-sm text-emerald-100">Awais&apos;s recipe of the day</p>
        <h2 className="mt-1 text-2xl font-bold">{today.title}</h2>
        <p className="mt-2 max-w-xl text-emerald-50">{today.description}</p>
        <Link
          href={`/recipes/${today.id}`}
          className="mt-5 inline-block rounded-md bg-white px-4 py-2 font-medium text-emerald-900 hover:bg-emerald-50"
        >
          View recipe
        </Link>
      </section>

      <div className="mt-10 flex items-baseline justify-between">
        <h2 className="text-xl font-semibold">More recipes</h2>
        <Link href="/recipes" className="text-emerald-700 hover:underline">
          See all
        </Link>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
}
