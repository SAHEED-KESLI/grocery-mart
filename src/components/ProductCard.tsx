"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const outOfStock = product.stock === 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-navy-800">
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-white dark:bg-navy-800"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        {product.isOnSale && (
          <span className="absolute left-3 top-3 rounded-full bg-primary-500 px-2.5 py-1 text-xs font-bold text-white">
            Sale
          </span>
        )}
        {outOfStock && (
          <span className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary-600">
          {product.category}
        </span>
        <Link
          href={`/product/${product.id}`}
          className="mt-1 font-semibold text-gray-900 transition hover:text-primary-500 dark:text-white"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center gap-0.5 text-amber-400">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`h-3.5 w-3.5 ${
                n <= Math.round(product.rating)
                  ? "fill-current"
                  : "fill-gray-200 text-gray-200 dark:fill-gray-600 dark:text-gray-600"
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
            {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-primary-500">
            {formatNaira(product.price)}
          </span>
          {product.isOnSale && (
            <span className="text-sm text-gray-400 line-through dark:text-gray-500">
              {formatNaira(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          onClick={handleAdd}
          disabled={outOfStock}
          className={`mt-3 flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition ${
            outOfStock
              ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
              : added
                ? "border-secondary-600 bg-secondary-600 text-white"
                : "border-gray-300 bg-transparent text-gray-700 hover:border-secondary-500 hover:bg-secondary-500 hover:text-white dark:border-white/20 dark:text-gray-200"
          }`}
        >
          <ShoppingCart className="h-4 w-4" />
          {added ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
