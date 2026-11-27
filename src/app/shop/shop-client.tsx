"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, CATEGORIES, type Category } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type Sort = "featured" | "price-asc" | "price-desc" | "rating";

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Rating",
};

function isCategory(value: string): value is Category {
  return (CATEGORIES as string[]).includes(value);
}

export default function ShopClient() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory = searchParams.get("category") ?? "";
  const key = `${initialSearch}|${initialCategory}`;

  return (
    <ShopBrowser
      key={key}
      initialSearch={initialSearch}
      initialCategory={isCategory(initialCategory) ? initialCategory : "All"}
    />
  );
}

function ShopBrowser({
  initialSearch,
  initialCategory,
}: {
  initialSearch: string;
  initialCategory: Category | "All";
}) {
  const [query, setQuery] = useState(initialSearch);
  const [category, setCategory] = useState<Category | "All">(initialCategory);
  const [sort, setSort] = useState<Sort>("featured");

  const filtered = useMemo(() => {
    let list = products.filter((product) => {
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesCategory =
        category === "All" || product.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [query, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl dark:text-white">
        Shop All Groceries
      </h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        {filtered.length} product{filtered.length === 1 ? "" : "s"} available
      </p>

      {/* controls */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("All")}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              category === "All"
                ? "bg-primary-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-secondary-100 dark:bg-navy-800 dark:text-gray-200"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                category === cat
                  ? "bg-primary-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-secondary-100 dark:bg-navy-800 dark:text-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products…"
            className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-800 dark:text-gray-100"
          />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-800 dark:text-gray-100"
          >
            {(Object.keys(sortLabels) as Sort[]).map((value) => (
              <option key={value} value={value}>
                {sortLabels[value]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* grid */}
      {filtered.length === 0 ? (
        <p className="py-20 text-center text-gray-500 dark:text-gray-400">
          No products found. Try a different search or category.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
