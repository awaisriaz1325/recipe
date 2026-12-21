# Desi Recipe Book

A small recipe website built with Next.js (App Router), TypeScript and Tailwind CSS for CSC337 Assignment 3.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

## Environment variable

| Name | Purpose |
|---|---|
| `RECIPE_OF_THE_DAY` | id of the recipe shown on the home page, e.g. `chicken-biryani` |

The home page is generated at build time, so redeploy after changing the value on Vercel.

## Routes

| Route | Description |
|---|---|
| `/` | Home page with the recipe of the day |
| `/recipes` | All recipes with search and category filter |
| `/recipes/[id]` | Recipe details with a servings counter |
| `/categories` | Recipes grouped by category |
| `/tips` | Cooking tips and measurements |
| `/about` | About us page |
| `/api/recipes` | Recipes as JSON, optional `?category=snack` |
| `/api/admin/status` | Site settings, needs `Authorization: Bearer <ADMIN_TOKEN>` |
