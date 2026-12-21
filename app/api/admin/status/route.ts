import { isAdmin } from "@/lib/admin";
import { rateLimit } from "@/lib/rate-limit";
import { getRecipeOfTheDay, getRecipes } from "@/lib/recipes";

// GET /api/admin/status
// Settings of the running site, only meant for the site owner.
export function GET(request: Request) {
  const limited = rateLimit(request, "admin", 10);
  if (limited) return limited;

  if (!isAdmin(request)) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "WWW-Authenticate": "Bearer" } }
    );
  }

  return Response.json({
    recipeOfTheDay: getRecipeOfTheDay().id,
    recipeCount: getRecipes().length,
    environment: process.env.NODE_ENV,
    nodeVersion: process.version,
  });
}
