import type { NextRequest } from "next/server";
import { getRecipes } from "@/lib/recipes";

// GET /api/recipes
// GET /api/recipes?category=snack
export function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  let recipes = getRecipes();

  if (category) {
    recipes = recipes.filter(
      (recipe) => recipe.category.toLowerCase() === category.toLowerCase()
    );
  }

  return Response.json({
    author: "M. Awais Riaz (FA23-BCS-060)",
    count: recipes.length,
    recipes,
  });
}
