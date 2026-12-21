"use client";

import { useState } from "react";
import RecipeCard from "@/components/RecipeCard";
import type { Recipe } from "@/lib/recipes";

export default function RecipeBrowser({ recipes }: { recipes: Recipe[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(recipes.map((r) => r.category))];

  const results = recipes.filter((recipe) => {
    const matchesSearch = recipe.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory = category === "All" || recipe.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <label className="flex-1 text-sm font-medium">
          Search by name
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. biryani"
            className="mt-1 block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base font-normal"
          />
        </label>
        <label className="text-sm font-medium sm:w-48">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block h-[42px] w-full rounded-md border border-stone-300 bg-white px-3 text-base font-normal"
          >
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-stone-600" aria-live="polite">
        Showing {results.length} of {recipes.length} recipes
      </p>

      {results.length > 0 ? (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="mt-3 rounded-lg border border-stone-200 bg-white p-6">
          No recipe matches your search. Try another name or category.
        </p>
      )}
    </div>
  );
}
