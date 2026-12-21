import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-lg font-semibold text-emerald-700">404</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-stone-600">
        This page or recipe does not exist. It may have been removed or the
        link is wrong.
      </p>
      <Link
        href="/recipes"
        className="mt-6 inline-block rounded-md bg-emerald-800 px-4 py-2 font-medium text-white hover:bg-emerald-900"
      >
        Browse recipes
      </Link>
    </div>
  );
}
