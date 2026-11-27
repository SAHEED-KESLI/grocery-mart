"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ShoppingCart, Leaf } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* top strip */}
      <div className="bg-brand-800 px-4 py-1.5 text-center text-xs font-semibold text-white sm:text-sm">
        Free delivery on orders above ₦10,000 — order today!
      </div>

      {/* logo / search / cart */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-extrabold text-brand-700">
                Grocery Mart
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-gray-500">
                Online Grocery Shopping
              </span>
            </span>
          </Link>

          <form action="/shop" className="hidden max-w-xl flex-1 md:block">
            <div className="flex w-full">
              <input
                type="search"
                name="search"
                placeholder="Search for groceries…"
                className="w-full rounded-l-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                aria-label="Search"
                className="rounded-r-full bg-brand-500 px-4 text-white transition hover:bg-brand-600"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          <Link
            href="/cart"
            className="relative flex items-center gap-1 rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-brand-500 hover:text-brand-600"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* nav */}
      <nav className="bg-brand-500">
        <div className="mx-auto flex max-w-7xl items-center px-4">
          <button
            className="py-3 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <ul className="hidden md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`block px-5 py-3 text-sm font-semibold transition ${
                    pathname === l.href
                      ? "bg-brand-600 text-white"
                      : "text-white hover:bg-brand-600"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {open && (
          <div className="border-t border-brand-400 bg-brand-500 px-4 pb-3 md:hidden">
            <form action="/shop" className="flex pt-3">
              <input
                type="search"
                name="search"
                placeholder="Search groceries…"
                className="w-full rounded-l-md border border-brand-400 bg-white px-3 py-2 text-sm outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="rounded-r-md bg-brand-700 px-3 text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`mt-1 block rounded px-3 py-2 text-sm font-semibold text-white hover:bg-brand-600 ${
                  pathname === l.href ? "bg-brand-600" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
