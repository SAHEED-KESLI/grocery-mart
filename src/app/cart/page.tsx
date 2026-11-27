"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";

const DELIVERY_FEE = 1000;
const FREE_DELIVERY_THRESHOLD = 10000;

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } =
    useCart();

  const delivery = totalPrice > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = totalPrice + delivery;

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-600" />
        <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
          Your cart is empty
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Looks like you have not added anything yet.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-primary-500 px-8 py-3 font-semibold text-white transition hover:bg-primary-600"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
        Your Cart
      </h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        {totalItems} item{totalItems === 1 ? "" : "s"} in your cart
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-navy-800"
            >
              <Link
                href={`/product/${item.id}`}
                className="relative block h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-white sm:h-28 sm:w-28 dark:bg-navy-800"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/product/${item.id}`}
                      className="font-semibold text-gray-900 hover:text-primary-500 dark:text-white"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {item.category}
                    </p>
                    <p className="mt-1 font-bold text-primary-500">
                      {formatNaira(item.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-gray-400 transition hover:text-red-500"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-gray-200 dark:border-white/15">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="px-3 py-1.5 text-gray-600 transition hover:text-primary-500 dark:text-gray-300"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold dark:text-gray-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="px-3 py-1.5 text-gray-600 transition hover:text-primary-500 disabled:opacity-40 dark:text-gray-300"
                      disabled={item.quantity >= item.stock}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">
                    {formatNaira(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-sm font-semibold text-gray-500 transition hover:text-red-500 dark:text-gray-400"
          >
            Clear Cart
          </button>
        </div>

        {/* summary */}
        <div className="h-fit rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-navy-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Order Summary
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500 dark:text-gray-400">Subtotal</dt>
              <dd className="font-semibold text-gray-900 dark:text-white">
                {formatNaira(totalPrice)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500 dark:text-gray-400">Delivery</dt>
              <dd className="font-semibold text-gray-900 dark:text-white">
                {delivery === 0 ? "Free" : formatNaira(delivery)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-3 text-base dark:border-white/10">
              <dt className="font-bold text-gray-900 dark:text-white">Total</dt>
              <dd className="font-bold text-primary-500">{formatNaira(total)}</dd>
            </div>
          </dl>
          {delivery > 0 && (
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Add {formatNaira(FREE_DELIVERY_THRESHOLD - totalPrice)} more for
              free delivery.
            </p>
          )}
          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-primary-500 py-3 text-center font-semibold text-white transition hover:bg-primary-600"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
