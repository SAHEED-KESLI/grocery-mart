"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Minus, Plus, ShoppingCart, ArrowLeft } from "lucide-react";
import type { Product } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

function stockLabel(stock: number): { text: string; color: string } {
  if (stock === 0) return { text: "Out of Stock", color: "text-red-500" };
  if (stock <= 10) return { text: "Low Stock", color: "text-amber-600" };
  return { text: "In Stock", color: "text-green-600" };
}

export default function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const stock = stockLabel(product.stock);
  const outOfStock = product.stock === 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1 text-sm font-semibold text-secondary-600 transition hover:text-primary-500 dark:text-secondary-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* image */}
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-gray-100 bg-white dark:border-white/10 dark:bg-navy-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {product.isOnSale && (
            <span className="absolute left-4 top-4 rounded-full bg-primary-500 px-3 py-1 text-sm font-bold text-white">
              Sale
            </span>
          )}
        </div>

        {/* details */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary-600 dark:text-secondary-300">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl dark:text-white">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-0.5 text-amber-400">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`h-5 w-5 ${
                  n <= Math.round(product.rating)
                    ? "fill-current"
                    : "fill-gray-200 text-gray-200 dark:fill-gray-600 dark:text-gray-600"
                }`}
              />
            ))}
            <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
              {product.rating.toFixed(1)} rating
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-primary-500">
              {formatNaira(product.price)}
            </span>
            {product.isOnSale && (
              <span className="text-lg text-gray-400 line-through dark:text-gray-500">
                {formatNaira(product.oldPrice)}
              </span>
            )}
          </div>

          <p className={`mt-3 font-semibold ${stock.color}`}>{stock.text}</p>

          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">
            {product.description}
          </p>

          {/* quantity + add to cart */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-gray-200 dark:border-white/15">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-4 py-2.5 text-gray-600 transition hover:text-primary-500 disabled:opacity-40 dark:text-gray-300"
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-semibold dark:text-gray-100">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                aria-label="Increase quantity"
                className="px-4 py-2.5 text-gray-600 transition hover:text-primary-500 disabled:opacity-40 dark:text-gray-300"
                disabled={quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              disabled={outOfStock}
              className={`flex items-center gap-2 rounded-full px-8 py-3 font-semibold text-white transition ${
                outOfStock
                  ? "cursor-not-allowed bg-gray-300"
                  : added
                    ? "bg-secondary-600"
                    : "bg-primary-500 hover:bg-primary-600"
              }`}
            >
              <ShoppingCart className="h-5 w-5" />
              {added ? "Added!" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* related products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
            Related Products
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
