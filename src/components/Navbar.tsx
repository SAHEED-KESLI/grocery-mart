"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  Sun,
  Moon,
  User,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm dark:bg-navy-900">
      {/* top row: search / logo / cart */}
      <div className="border-b border-gray-100 dark:border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center gap-4 px-4 py-3">
          {/* search */}
          <form action="/shop" className="hidden md:block">
            <div className="relative">
              <input
                type="search"
                name="search"
                placeholder="Search here…"
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-800 dark:text-gray-100"
              />
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </div>
          </form>

          {/* logo */}
          <Link href="/" className="justify-self-center text-center leading-tight">
            <span className="block text-2xl font-extrabold text-gray-900 dark:text-white">
              Grocery Mart
            </span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
              Online Grocery Shopping
            </span>
          </Link>

          {/* user + cart */}
          <div className="flex items-center justify-end gap-4">
            <button
              type="button"
              aria-label="Account"
              className="hidden text-gray-700 transition hover:text-primary-500 sm:block dark:text-gray-200"
            >
              <User className="h-6 w-6" />
            </button>
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative text-gray-700 transition hover:text-primary-500 dark:text-gray-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* nav row */}
      <nav className="border-b border-gray-100 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <button
            type="button"
            className="py-3 text-gray-700 md:hidden dark:text-gray-200"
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
                  className={`block border-b-2 px-5 py-3 text-sm font-semibold uppercase tracking-wide transition ${
                    pathname === l.href
                      ? "border-primary-500 text-primary-500"
                      : "border-transparent text-gray-700 hover:text-primary-500 dark:text-gray-200"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="py-3 text-gray-700 transition hover:text-primary-500 dark:text-gray-200"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </div>

        {open && (
          <div className="border-t border-gray-100 px-4 pb-3 md:hidden dark:border-white/10">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded px-3 py-2 text-sm font-semibold ${
                  pathname === l.href
                    ? "text-primary-500"
                    : "text-gray-700 dark:text-gray-200"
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
