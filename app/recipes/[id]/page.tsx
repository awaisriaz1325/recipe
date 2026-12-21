// Author: M. Awais Riaz (FA23-BCS-060)
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import IngredientList from "@/components/IngredientList";
import { getRecipe, getRecipes } from "@/lib/recipes";

type Props = {
  params: Promise<{ id: string }>;
};

// Tells Next.js which recipe pages to generate at build time
export function generateStaticParams() {
  return getRecipes().map((recipe) => ({ id: recipe.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: getRecipe(id)?.title ?? "Recipe not found" };
}

export default async function RecipePage({ params }: Props) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <article>
      <Link href="/recipes" className="text-emerald-700 hover:underline">
        Back to recipes
      </Link>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{recipe.title}</h1>
      <p className="mt-2 max-w-2xl text-stone-600">{recipe.description}</p>
      <p className="mt-2 text-sm text-stone-500">
        {recipe.category}, ready in {recipe.minutes} minutes
      </p>

      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <IngredientList
          ingredients={recipe.ingredients}
          baseServings={recipe.servings}
        />
        <section>
          <h2 className="text-xl font-semibold">Method</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-semibold marker:text-emerald-700">
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
