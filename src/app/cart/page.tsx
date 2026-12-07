"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useEffect } from "react";
import { formatNaira } from "@/lib/format";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";

const DELIVERY_FEE = 1000;
const FREE_DELIVERY_THRESHOLD = 10000;

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalPrice } =
    useCart();

  const delivery = totalPrice > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = totalPrice + delivery;

  useEffect(() => {
    const element = document.getElementById("cart-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [cart.length]);

  return (
    <>
      <PageBanner>Shopping Cart</PageBanner>
      <Breadcrumb current="Shopping Cart" />

      <div className="py-12 lg:py-16" id="cart-section">
        <div className="container-site">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-600" />
              <h1 className="mt-4 text-3xl font-bold text-[#060606] dark:text-white">
                Your cart is empty
              </h1>
              <p className="mt-2 text-[#999] dark:text-gray-400">
                Looks like you have not added anything yet.
              </p>
              <Link href="/shop" className="btn-primary mt-6">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-3">
              {/* items */}
              <div className="lg:col-span-2">
                <div className="overflow-hidden rounded-lg border border-[#e1e1e1] dark:border-white/15">
                  <div className="hidden grid-cols-12 gap-4 border-b border-[#e1e1e1] bg-[#fafafb] px-6 py-4 text-sm font-semibold uppercase text-[#060606] sm:grid dark:border-white/15 dark:bg-navy-800 dark:text-white">
                    <span className="col-span-6">Product</span>
                    <span className="col-span-2 text-center">Price</span>
                    <span className="col-span-2 text-center">Quantity</span>
                    <span className="col-span-2 text-right">Total</span>
                  </div>

                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 items-center gap-4 border-b border-[#e1e1e1] px-6 py-5 last:border-b-0 dark:border-white/10"
                    >
                      <div className="col-span-12 flex items-center gap-4 sm:col-span-6">
                        <Link
                          href={`/product/${item.id}`}
                          className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#f4f4f4] dark:bg-navy-950"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-contain"
                          />
                        </Link>
                        <div>
                          <Link
                            href={`/product/${item.id}`}
                            className="font-semibold text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-[#999] dark:text-gray-500">
                            {item.category}
                          </p>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="mt-1 inline-flex items-center gap-1 text-sm text-[#999] transition-colors hover:text-red-500 dark:text-gray-500"
                          >
                            <Trash2 className="h-4 w-4" /> Remove
                          </button>
                        </div>
                      </div>

                      <div className="col-span-4 text-center text-[#060606] sm:col-span-2 dark:text-white">
                        {formatNaira(item.price)}
                      </div>

                      <div className="col-span-4 sm:col-span-2">
                        <div className="mx-auto flex w-fit items-center rounded-md border border-[#e1e1e1] dark:border-white/15">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1.5 text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[32px] text-center text-sm font-semibold text-[#060606] dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            disabled={item.quantity >= item.stock}
                            className="px-2.5 py-1.5 text-[#060606] transition-colors hover:text-primary-500 disabled:opacity-40 dark:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="col-span-4 text-right font-bold text-[#060606] sm:col-span-2 dark:text-white">
                        {formatNaira(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={clearCart}
                  className="mt-4 text-sm font-semibold text-[#999] transition-colors hover:text-red-500 dark:text-gray-400"
                >
                  Clear Cart
                </button>
              </div>

              {/* summary */}
              <div className="h-fit rounded-lg border border-[#e1e1e1] p-6 dark:border-white/15">
                <h2 className="footer-heading">Cart Totals</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#999] dark:text-gray-400">Subtotal</dt>
                    <dd className="font-semibold text-[#060606] dark:text-white">
                      {formatNaira(totalPrice)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#999] dark:text-gray-400">Delivery</dt>
                    <dd className="font-semibold text-[#060606] dark:text-white">
                      {delivery === 0 ? "Free" : formatNaira(delivery)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#e1e1e1] pt-3 text-base dark:border-white/15">
                    <dt className="font-bold text-[#060606] dark:text-white">
                      Total
                    </dt>
                    <dd className="font-bold text-primary-500">
                      {formatNaira(total)}
                    </dd>
                  </div>
                </dl>
                {delivery > 0 && (
                  <p className="mt-3 text-xs text-[#999] dark:text-gray-400">
                    Add {formatNaira(FREE_DELIVERY_THRESHOLD - totalPrice)} more
                    for free delivery.
                  </p>
                )}
                <Link href="/checkout" className="btn-primary mt-6 w-full">
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
