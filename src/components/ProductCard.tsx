"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye } from "lucide-react";
import type { Product } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductCard({
  product,
  align = "left",
  portrait = false,
  showBadge = false,
}: {
  product: Product;
  align?: "left" | "center";
  portrait?: boolean;
  showBadge?: boolean;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock === 0;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article
      className={`group flex h-full flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <Link
        href={`/product/${product.id}`}
        className={`relative block w-full overflow-hidden rounded-lg bg-[#f4f4f4] dark:bg-navy-950 ${
          portrait ? "aspect-[3/4]" : "aspect-square"
        }`}
        aria-label={product.name}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Template hover animation: dark veil sweeps in and the eye slides down. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex translate-x-[460px] -translate-y-[100px] rotate-180 items-center justify-center bg-black/25 opacity-0 transition-all delay-[400ms] duration-200 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100 group-hover:delay-0"
        >
          <span className="flex h-9 w-9 -translate-y-[200px] items-center justify-center bg-white text-[#212121] transition-transform duration-200 ease-in-out group-hover:translate-y-0 group-hover:delay-300">
            <Eye className="h-4 w-4" />
          </span>
        </span>

        {showBadge && product.isOnSale && (
          <span className="absolute right-[5%] top-[5%] z-20 flex h-12 w-12 items-center justify-center rounded-full bg-secondary-500 text-[11px] font-semibold text-white">
            New
          </span>
        )}
        {outOfStock && (
          <span className="absolute inset-x-0 bottom-0 z-20 bg-black/60 py-1 text-center text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </Link>

      <div
        className={`flex w-full flex-1 flex-col pt-5 ${
          align === "center" ? "items-center" : ""
        }`}
      >
        <h3 className="text-[18px] font-bold leading-6">
          <Link
            href={`/product/${product.id}`}
            className="text-primary-500 transition-colors hover:text-secondary-600 hover:no-underline dark:hover:text-secondary-300"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-3">
          {product.oldPrice > product.price && (
            <span className="text-[15px] font-light text-[#999] line-through dark:text-gray-500">
              {formatNaira(product.oldPrice)}
            </span>
          )}
          <span className="text-[19px] font-semibold text-[#060606] dark:text-white">
            {formatNaira(product.price)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={outOfStock}
          className="mt-4 rounded-[5px] border border-[#c1c1c1] bg-transparent px-[21px] py-[7px] text-[14px] text-[#060606] transition-colors duration-500 hover:border-secondary-500 hover:bg-secondary-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/30 dark:text-gray-100 dark:hover:border-secondary-500"
        >
          {added ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
