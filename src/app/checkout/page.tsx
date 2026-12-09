"use client";

import { useState, type FormEvent, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";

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

  // Show delivery charge only after an address has been entered.
  const showDelivery = address.trim().length > 0;

  const delivery = totalPrice > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  // Delivery is only factored into the total once an address has been entered.
  const total = showDelivery ? totalPrice + delivery : totalPrice;

  useEffect(() => {
    const element = document.getElementById("order-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [orderNumber]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const number = `GM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(number);
    clearCart();
  };

  return (
    <>
      <PageBanner>Checkout</PageBanner>
      <Breadcrumb current="Checkout" />

      <div className="py-12 lg:py-16">
        <div className="container-site">
          {orderNumber ? (
            <div className="py-16 text-center" id="order-section">
              <CheckCircle2 className="mx-auto h-16 w-16 text-primary-500" />
              <h1 className="mt-4 text-3xl font-bold text-[#060606] dark:text-white">
                Thank you! Your order is on the way
              </h1>
              <p className="mt-2 text-[#999] dark:text-gray-400">
                Order Number:{" "}
                <span className="font-bold text-[#060606] dark:text-white">
                  {orderNumber}
                </span>
              </p>
              <p className="mt-1 text-[#999] dark:text-gray-400">
                We have sent a confirmation to your phone.
              </p>
              <Link href="/" className="btn-primary mt-6">
                Back to Home
              </Link>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center">
              <h1 className="text-3xl font-bold text-[#060606] dark:text-white">
                Your cart is empty
              </h1>
              <p className="mt-2 text-[#999] dark:text-gray-400">
                Add some items before checking out.
              </p>
              <Link href="/shop" className="btn-primary mt-6">
                Go to Shop
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-3">
              <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-2">
                <div className="rounded-lg border border-[#e1e1e1] p-6 dark:border-white/15">
                  <h2 className="footer-heading">Billing Details</h2>
                  <div className="mt-4 grid gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1 block text-sm font-semibold text-[#060606] dark:text-white"
                      >
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        required
                        placeholder="John Doe"
                        className="form-field"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1 block text-sm font-semibold text-[#060606] dark:text-white"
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
                        className="form-field"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="address"
                        className="mb-1 block text-sm font-semibold text-[#060606] dark:text-white"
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
                        className="form-field resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-[#e1e1e1] p-6 dark:border-white/15">
                  <h2 className="footer-heading">Payment Method</h2>
                  <div className="mt-4 space-y-3">
                    {paymentMethods.map((method) => (
                      <label
                        key={method}
                        className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#e1e1e1] px-4 py-3 text-sm font-semibold text-[#060606] transition-colors hover:border-secondary-400 dark:border-white/15 dark:text-white"
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method}
                          checked={payment === method}
                          onChange={() => setPayment(method)}
                          className="h-4 w-4 accent-primary-500"
                        />
                        {method}
                      </label>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Place Order
                </button>
              </form>

              <div className="h-fit rounded-lg border border-[#e1e1e1] p-6 dark:border-white/15">
                <h2 className="footer-heading">Your Order</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#999] dark:text-gray-400">
                      Subtotal ({totalItems})
                    </dt>
                    <dd className="font-semibold text-[#060606] dark:text-white">
                      {formatNaira(totalPrice)}
                    </dd>
                  </div>
                  {showDelivery && (
                    <div className="flex justify-between">
                      <dt className="text-[#999] dark:text-gray-400">Delivery</dt>
                      <dd className="font-semibold text-[#060606] dark:text-white">
                        {delivery === 0 ? "Free" : formatNaira(delivery)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#e1e1e1] pt-3 text-base dark:border-white/15">
                    <dt className="font-bold text-[#060606] dark:text-white">
                      Total
                    </dt>
                    <dd className="font-bold text-primary-500">
                      {formatNaira(total)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
