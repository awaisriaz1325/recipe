import type { Metadata } from "next";
import Link from "next/link";
import { getRecipes } from "@/lib/recipes";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  const recipes = getRecipes();
  const categories = [...new Set(recipes.map((recipe) => recipe.category))];

  return (
    <>
      <section className="rounded-lg bg-emerald-800 p-6 text-white sm:p-10">
        <h1 className="text-3xl font-bold sm:text-4xl">About us</h1>
        <p className="mt-3 max-w-2xl text-lg text-emerald-50">
          We are Pindi Brothers Limited, and we love the food that is cooked
          at home every day: a pot of daal, a fresh paratha, and biryani when
          guests come over.
        </p>
      </section>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="text-2xl font-semibold">Why we started</h2>
          <p className="mt-3 text-stone-700">
            Many family recipes are never written down. You are told to add
            &quot;a little&quot; salt or cook it &quot;until it looks
            right&quot;, which is hard to follow when you are cooking a dish
            for the first time.
          </p>
          <p className="mt-3 text-stone-700">
            Desi Recipe Book puts these dishes in one place, with clear
            quantities and short steps that a beginner can follow.
          </p>
          <p className="mt-3 text-stone-700">
            The website is a project by{" "}
            <strong>M. Awais Riaz (FA23-BCS-060)</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">How we write recipes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700 marker:text-emerald-700">
            <li>Ingredients you can find at a local store</li>
            <li>Every step in simple words, in the order you do it</li>
            <li>Cooking time shown before you start</li>
            <li>Quantities that change with the number of people</li>
          </ul>
        </section>
      </div>

      <section className="mt-10 rounded-lg border border-stone-200 bg-white p-6">
        <h2 className="text-2xl font-semibold">What we cook</h2>
        <p className="mt-2 text-stone-700">
          We have {recipes.length} recipes so far, from breakfast to dessert.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <li
              key={category}
              className="rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-800"
            >
              {category}
            </li>
          ))}
        </ul>
        <Link
          href="/recipes"
          className="mt-6 inline-block rounded-md bg-emerald-800 px-4 py-2 font-medium text-white hover:bg-emerald-900"
        >
          Browse recipes
        </Link>
      </section>
    </>
  );
}
