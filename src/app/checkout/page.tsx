"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";

type PaymentMethod = "Cash on Delivery" | "Card" | "Transfer";

const DELIVERY_FEE = 1000;
const FREE_DELIVERY_THRESHOLD = 10000;

const paymentMethods: PaymentMethod[] = [
  "Cash on Delivery",
  "Card",
  "Transfer",
];

export default function CheckoutPage() {
  const { cart, clearCart, totalItems, totalPrice } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("Cash on Delivery");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const delivery = totalPrice > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = totalPrice + delivery;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const number = `GM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(number);
    clearCart();
  };

  // Success screen after an order is placed.
  if (orderNumber) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-brand-500" />
        <h1 className="mt-4 text-3xl font-extrabold text-gray-900">
          Thank you! Your order is on the way
        </h1>
        <p className="mt-2 text-gray-500">
          Order Number: <span className="font-bold text-gray-900">{orderNumber}</span>
        </p>
        <p className="mt-1 text-gray-500">
          We have sent a confirmation to your phone.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-brand-500 px-8 py-3 font-semibold text-white transition hover:bg-brand-600"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // Empty cart guard.
  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-gray-500">Add some items before checking out.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-brand-500 px-8 py-3 font-semibold text-white transition hover:bg-brand-600"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900">Checkout</h1>
      <p className="mt-2 text-gray-500">Fill in your delivery details</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 lg:col-span-2"
        >
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Delivery Details</h2>
            <div className="mt-4 grid gap-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1 block text-sm font-semibold text-gray-700"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1 block text-sm font-semibold text-gray-700"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                  type="tel"
                  placeholder="+234 800 000 0000"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="mb-1 block text-sm font-semibold text-gray-700"
                >
                  Address
                </label>
                <textarea
                  id="address"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  required
                  rows={3}
                  placeholder="House number, street, city"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Payment Method</h2>
            <div className="mt-4 space-y-3">
              {paymentMethods.map((method) => (
                <label
                  key={method}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-brand-400"
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={payment === method}
                    onChange={() => setPayment(method)}
                    className="h-4 w-4 accent-brand-500"
                  />
                  {method}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600"
          >
            Place Order
          </button>
        </form>

        {/* summary */}
        <div className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Items ({totalItems})</dt>
              <dd className="font-semibold text-gray-900">
                {formatNaira(totalPrice)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Delivery</dt>
              <dd className="font-semibold text-gray-900">
                {delivery === 0 ? "Free" : formatNaira(delivery)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-3 text-base">
              <dt className="font-bold text-gray-900">Total</dt>
              <dd className="font-bold text-gray-900">{formatNaira(total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
