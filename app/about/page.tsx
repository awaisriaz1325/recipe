import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold">About this project</h1>
      <p className="mt-4 text-stone-700">
        Desi Recipe Book is a small Next.js application made for the CSC337
        Advanced Web Technologies course at COMSATS University Islamabad.
      </p>
      <p className="mt-4 text-stone-700">
        The recipes are stored in a JSON file and rendered on the server. The
        search box and the servings counter run in the browser because they
        need to react to the user.
      </p>
      <p className="mt-4 text-stone-700">
        The same data is also available as JSON at{" "}
        <a href="/api/recipes" className="text-emerald-700 underline">
          /api/recipes
        </a>
        .
      </p>
    </div>
  );
}
