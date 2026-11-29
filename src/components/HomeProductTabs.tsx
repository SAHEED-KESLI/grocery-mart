"use client";

import { useState } from "react";
import { products, type Category } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const tabLabels: { category: Category; label: string }[] = [
  { category: "Vegetables", label: "Vegetables" },
  { category: "Seafood", label: "Meats & Seafood" },
  { category: "Bakery", label: "Bakery" },
  { category: "Drinks", label: "Beverages" },
];

export default function HomeProductTabs() {
  const [active, setActive] = useState<Category>("Vegetables");
  const items = products.filter((p) => p.category === active).slice(0, 3);

  return (
    <div>
      <ul className="flex flex-wrap gap-x-2 border-b border-[#dee2e6] dark:border-white/15">
        {tabLabels.map((tab) => (
          <li key={tab.category}>
            <button
              type="button"
              onClick={() => setActive(tab.category)}
              className={`mb-[-1px] border px-4 py-2 text-[18px] transition-colors ${
                active === tab.category
                  ? "bg-primary-500 text-white"
                  : "border-transparent text-[#060606] hover:border-[#e9ecef] dark:text-white"
              }`}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      <div
        key={active}
        className="tab-fade-in mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((product) => (
          <ProductCard key={product.id} product={product} align="center" />
        ))}
      </div>
    </div>
  );
}
