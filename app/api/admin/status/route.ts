import { getRecipeOfTheDay, getRecipes } from "@/lib/recipes";

// GET /api/admin/status
// Settings of the running site, only meant for the site owner.
export function GET() {
  return Response.json({
    recipeOfTheDay: getRecipeOfTheDay().id,
    recipeCount: getRecipes().length,
    environment: process.env.NODE_ENV,
    nodeVersion: process.version,
  });
}
