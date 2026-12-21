import type { NextRequest } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { getRecipes } from "@/lib/recipes";

const categories = ["main", "rice", "breakfast", "snack", "dessert", "drink"] as const;

// Only a known category is accepted. Any other parameter is rejected.
const querySchema = z.strictObject({
  category: z.string().toLowerCase().pipe(z.enum(categories)).optional(),
});

// GET /api/recipes
// GET /api/recipes?category=snack
export function GET(request: NextRequest) {
  const limited = rateLimit(request, "recipes", 30);
  if (limited) return limited;

  const query = querySchema.safeParse(
    Object.fromEntries(request.nextUrl.searchParams)
  );

  if (!query.success) {
    return Response.json(
      { error: `Invalid query. Use ?category= with one of: ${categories.join(", ")}` },
      { status: 400 }
    );
  }

  const { category } = query.data;
  const recipes = getRecipes().filter(
    (recipe) => !category || recipe.category.toLowerCase() === category
  );

  return Response.json({
    author: "M. Awais Riaz (FA23-BCS-060)",
    count: recipes.length,
    recipes,
  });
}
