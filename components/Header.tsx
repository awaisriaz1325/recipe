import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-emerald-800">
          Desi Recipe Book{" "}
          <span className="whitespace-nowrap text-sm font-medium text-stone-600">
            by M. Awais Riaz
          </span>
        </Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-stone-700">
          <Link href="/" className="hover:text-emerald-700">
            Home
          </Link>
          <Link href="/recipes" className="hover:text-emerald-700">
            Recipes
          </Link>
          <Link href="/categories" className="hover:text-emerald-700">
            Categories
          </Link>
          <Link href="/tips" className="hover:text-emerald-700">
            Tips
          </Link>
          <Link href="/about" className="hover:text-emerald-700">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
