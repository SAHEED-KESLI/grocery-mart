"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { products, CATEGORIES, type Category } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type Sort = "featured" | "rating" | "price-asc" | "price-desc";

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  rating: "Best Rating",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
};

const BRANDS = Array.from(new Set(products.map((p) => p.brand)));

const PRICE_RANGES: { label: string; test: (price: number) => boolean }[] = [
  { label: "Below ₦ 1,000", test: (price) => price < 1000 },
  { label: "₦ 1,000 - 5,000", test: (price) => price >= 1000 && price <= 5000 },
  {
    label: "₦ 5,000 - 10,000",
    test: (price) => price > 5000 && price <= 10000,
  },
  { label: "Above ₦ 10,000", test: (price) => price > 10000 },
];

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
  const [brands, setBrands] = useState<string[]>([]);
  const [priceRanges, setPriceRanges] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggle = (list: string[], value: string) =>
    list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value];

  const filtered = useMemo(() => {
    let list = products.filter((product) => {
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesBrand = brands.length === 0 || brands.includes(product.brand);
      const matchesPrice =
        priceRanges.length === 0 ||
        priceRanges.some(
          (label) =>
            PRICE_RANGES.find((r) => r.label === label)?.test(product.price) ??
            false,
        );
      return matchesQuery && matchesCategory && matchesBrand && matchesPrice;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [query, category, brands, priceRanges, sort]);

  const selectCategory = (value: Category | "All") => setCategory(value);

  const activeFilterCount = brands.length + priceRanges.length;

  const clearFilters = () => {
    setBrands([]);
    setPriceRanges([]);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* sidebar: categories only */}
          <aside className="lg:col-span-3">
            <div className="mx-auto max-w-[300px]">
              <div className="mb-8">
                <h3 className="relative mb-4 pl-[2em] text-[1.3em] before:absolute before:left-0 before:top-1/2 before:h-px before:w-[14%] before:bg-secondary-500">
                  Categories
                </h3>
                <div className="mx-auto w-full border border-[#e1e1e1] px-6 py-6 dark:border-white/15">
                  <ul className="space-y-4">
                    <li>
                      <button
                        type="button"
                        onClick={() => selectCategory("All")}
                        className={`text-[15px] capitalize transition-colors hover:text-[#212121] ${
                          category === "All"
                            ? "font-semibold text-primary-500"
                            : "text-[#060606] dark:text-white"
                        }`}
                      >
                        All Products
                      </button>
                    </li>
                    {CATEGORIES.map((cat) => (
                      <li key={cat}>
                        <button
                          type="button"
                          onClick={() => selectCategory(cat)}
                          className={`text-[15px] capitalize transition-colors hover:text-[#212121] ${
                            category === cat
                              ? "font-semibold text-primary-500"
                              : "text-[#060606] dark:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>

          {/* results */}
          <div className="lg:col-span-9">
            {/* results bar */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[1.1em] font-medium text-[#060606] dark:text-white">
                Showing Results: {filtered.length}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products…"
                  aria-label="Search products"
                  className="rounded-md border border-[#e1e1e1] bg-white px-3 py-2 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-800 dark:text-gray-100"
                />
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#e1e1e1] bg-white px-3 py-2 text-sm text-[#060606] outline-none transition-colors hover:border-secondary-600 dark:border-white/15 dark:bg-navy-800 dark:text-gray-100"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filter
                  {activeFilterCount > 0 && (
                    <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-500 px-1 text-xs font-semibold text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  aria-label="Sort products"
                  className="rounded-md border border-[#e1e1e1] bg-white px-3 py-2 text-sm text-[#060606] outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-800 dark:text-gray-100"
                >
                  {(Object.keys(sortLabels) as Sort[]).map((value) => (
                    <option key={value} value={value}>
                      {sortLabels[value]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* active filter chips */}
            {(brands.length > 0 || priceRanges.length > 0) && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setBrands((b) => toggle(b, brand))}
                    className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1 text-xs text-[#060606] hover:border-secondary-500 dark:border-white/15 dark:text-gray-100"
                  >
                    {brand}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                {priceRanges.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setPriceRanges((r) => toggle(r, range))}
                    className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1 text-xs text-[#060606] hover:border-secondary-500 dark:border-white/15 dark:text-gray-100"
                  >
                    {range}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-primary-500 hover:text-secondary-600"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* grid */}
            {filtered.length === 0 ? (
              <p className="py-20 text-center text-[#999] dark:text-gray-400">
                No products found. Try a different search or filter.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    align="center"
                    portrait
                    showBadge
                  />
                ))}
              </div>
            )}

            {/* promo banners - below the products so they don't block the listing */}
            <div className="mt-12">
              <div className="grid max-w-md gap-4 sm:grid-cols-2">
                <Link
                  href="/shop?category=Vegetables"
                  className="relative overflow-hidden rounded-sm"
                >
                  <Image
                    src="/images/template/pbg1.jpg"
                    alt="Best price on vegetables"
                    width={300}
                    height={200}
                    className="h-auto w-full rounded-sm"
                  />
                  <div className="absolute bottom-[5%] left-0 right-0 px-2 text-center">
                    <h4 className="text-sm leading-snug text-white">
                      Best
                      <span className="block">Price</span> on Vegetables
                    </h4>
                  </div>
                </Link>
                <Link
                  href="/shop"
                  className="relative overflow-hidden rounded-sm"
                >
                  <Image
                    src="/images/template/pbg2.jpg"
                    alt="Best deals for new products"
                    width={300}
                    height={200}
                    className="h-auto w-full rounded-sm"
                  />
                  <div className="absolute bottom-[5%] left-0 right-0 px-2 text-center">
                    <h4 className="text-sm leading-snug text-white">
                      Best Deals <span className="block">For New</span> Products
                    </h4>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* filter modal */}
      {filtersOpen && (
        <FilterPanel
          brands={brands}
          priceRanges={priceRanges}
          onToggleBrand={(brand) => setBrands((b) => toggle(b, brand))}
          onTogglePrice={(range) => setPriceRanges((r) => toggle(r, range))}
          onClear={clearFilters}
          onClose={() => setFiltersOpen(false)}
        />
      )}
    </div>
  );
}

function FilterPanel({
  brands,
  priceRanges,
  onToggleBrand,
  onTogglePrice,
  onClear,
  onClose,
}: {
  brands: string[];
  priceRanges: string[];
  onToggleBrand: (brand: string) => void;
  onTogglePrice: (range: string) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Product filters"
        className="relative z-10 max-h-[85vh] w-full overflow-y-auto rounded-t-xl bg-white p-6 dark:bg-navy-900 sm:max-w-md sm:rounded-xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#060606] dark:text-white">
            Filters
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#060606] transition-colors hover:bg-[#f4f4f4] dark:text-white dark:hover:bg-navy-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* brand */}
        <div className="mb-8">
          <h3 className="mb-4 text-[1.1em] font-semibold text-[#060606] dark:text-white">
            Brand
          </h3>
          <ul className="space-y-3">
            {BRANDS.map((brand) => (
              <li key={brand}>
                <label className="flex cursor-pointer items-center gap-2 text-[15px] text-[#060606] dark:text-white">
                  <input
                    type="checkbox"
                    checked={brands.includes(brand)}
                    onChange={() => onToggleBrand(brand)}
                    className="h-4 w-4 accent-primary-500"
                  />
                  {brand}
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* price */}
        <div className="mb-8">
          <h3 className="mb-4 text-[1.1em] font-semibold text-[#060606] dark:text-white">
            Price
          </h3>
          <ul className="space-y-3">
            {PRICE_RANGES.map((range) => (
              <li key={range.label}>
                <label className="flex cursor-pointer items-center gap-2 text-[15px] text-[#060606] dark:text-white">
                  <input
                    type="checkbox"
                    checked={priceRanges.includes(range.label)}
                    onChange={() => onTogglePrice(range.label)}
                    className="h-4 w-4 accent-primary-500"
                  />
                  {range.label}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={onClear} className="btn-outline flex-1">
            Clear all
          </button>
          <button type="button" onClick={onClose} className="btn-primary flex-1">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
