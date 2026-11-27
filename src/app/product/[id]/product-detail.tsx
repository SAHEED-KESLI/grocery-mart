"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";

const sizes = ["500g", "1kg", "2kg"];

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
  const [size, setSize] = useState(sizes[0]);
  const [added, setAdded] = useState(false);

  const stock = stockLabel(product.stock);
  const outOfStock = product.stock === 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* image */}
          <div className="lg:col-span-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#f4f4f4] dark:bg-navy-950">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-contain"
              />
            </div>
          </div>

          {/* details */}
          <div className="lg:col-span-8">
            <h1 className="mb-4 text-[24px] font-medium text-[#212121] dark:text-white">
              {product.name}
            </h1>

            <div className="mb-8 flex items-center gap-0.5 text-amber-400">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`h-4 w-4 ${
                    n <= Math.round(product.rating)
                      ? "fill-current"
                      : "fill-gray-200 text-gray-200 dark:fill-gray-600 dark:text-gray-600"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-[#999] dark:text-gray-400">
                {product.rating.toFixed(1)}
              </span>
            </div>

            <div className="mb-8">
              <h5 className="mb-3 text-[16px] font-medium uppercase text-secondary-600 dark:text-secondary-300">
                <i>Description</i>
              </h5>
              <p className="text-[15px] leading-[1.8] text-[#999] dark:text-gray-400">
                {product.description}
              </p>
            </div>

            {/* quality stepper */}
            <div className="mb-8">
              <h5 className="mb-4 text-[16px] font-medium uppercase text-secondary-600 dark:text-secondary-300">
                Quality :
              </h5>
              <div className="inline-flex items-center rounded-md border border-[#e1e1e1] dark:border-white/15">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  className="px-4 py-2.5 text-[#060606] transition-colors hover:text-primary-500 disabled:opacity-40 dark:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[40px] text-center font-semibold text-[#060606] dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  aria-label="Increase quantity"
                  disabled={quantity >= product.stock}
                  className="px-4 py-2.5 text-[#060606] transition-colors hover:text-primary-500 disabled:opacity-40 dark:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* pack sizes */}
            <div className="mb-8">
              <h5 className="mb-4 text-[16px] font-medium uppercase text-secondary-600 dark:text-secondary-300">
                Quantity :
              </h5>
              <div className="flex flex-wrap gap-6">
                {sizes.map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-2 text-[14px] font-medium text-[#999] dark:text-gray-400"
                  >
                    <input
                      type="radio"
                      name="size"
                      checked={size === item}
                      onChange={() => setSize(item)}
                      className="h-3.5 w-3.5 accent-primary-500"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4 flex items-baseline gap-4">
              {product.oldPrice > product.price && (
                <span className="text-[15px] font-light text-[#999] line-through dark:text-gray-500">
                  {formatNaira(product.oldPrice)}
                </span>
              )}
              <span className="text-[19px] font-semibold text-[#060606] dark:text-white">
                {formatNaira(product.price)}
              </span>
            </div>

            <p className={`mb-6 text-sm font-semibold ${stock.color}`}>
              {stock.text}
            </p>

            <button
              type="button"
              onClick={handleAdd}
              disabled={outOfStock}
              className="inline-flex items-center gap-2 rounded-[5px] bg-primary-500 px-8 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-secondary-600 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              <ShoppingCart className="h-4 w-4" />
              {added ? "Added!" : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* related products */}
        {related.length > 0 && (
          <section className="mt-16">
            <SectionTitle>Related Products</SectionTitle>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} align="center" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
