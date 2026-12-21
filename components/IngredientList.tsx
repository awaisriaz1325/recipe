"use client";

import { useState } from "react";
import type { Ingredient } from "@/lib/recipes";

type Props = {
  ingredients: Ingredient[];
  baseServings: number;
};

const MAX_SERVINGS = 20;

export default function IngredientList({ ingredients, baseServings }: Props) {
  const [servings, setServings] = useState(baseServings);

  function scale(quantity: number) {
    const scaled = (quantity * servings) / baseServings;
    return Math.round(scaled * 100) / 100; // at most 2 decimal places
  }

  const buttonStyle =
    "h-10 w-10 rounded-md border border-stone-300 text-lg hover:bg-stone-100 disabled:opacity-40";

  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Ingredients</h2>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          aria-label="Decrease servings"
          className={buttonStyle}
          disabled={servings <= 1}
          onClick={() => setServings(servings - 1)}
        >
          -
        </button>
        <span className="min-w-24 text-center" aria-live="polite">
          {servings} {servings === 1 ? "serving" : "servings"}
        </span>
        <button
          type="button"
          aria-label="Increase servings"
          className={buttonStyle}
          disabled={servings >= MAX_SERVINGS}
          onClick={() => setServings(servings + 1)}
        >
          +
        </button>
      </div>

      <ul className="mt-5 divide-y divide-stone-100">
        {ingredients.map((item) => (
          <li key={item.name} className="flex justify-between gap-4 py-2">
            <span>{item.name}</span>
            <span className="text-right font-medium">
              {item.quantity !== null && scale(item.quantity)} {item.unit}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
