// Author: M. Awais Riaz (FA23-BCS-060)
import type { Metadata } from "next";
import RecipeBrowser from "@/components/RecipeBrowser";
import { getRecipes } from "@/lib/recipes";

export const metadata: Metadata = { title: "Recipes" };

// Server Component: loads the data and passes it to the client component
export default function RecipesPage() {
  const recipes = getRecipes();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">All recipes</h1>
      <RecipeBrowser recipes={recipes} />
    </>
  );
}
