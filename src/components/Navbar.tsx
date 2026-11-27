"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { CATEGORIES } from "@/data/products";

const pages = [
  { label: "About Us", href: "/about" },
  { label: "FAQ's", href: "/faq" },
  { label: "Shopping Cart", href: "/cart" },
  { label: "Checkout", href: "/checkout" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setAccountOpen(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => pathname === href;
  const productsActive =
    pathname.startsWith("/shop") || pathname.startsWith("/product");
  const pagesActive =
    pathname === "/about" ||
    pathname === "/faq" ||
    pathname === "/cart" ||
    pathname === "/checkout";

  return (
    <>
      <div className="bg-white dark:bg-navy-900">
        <div className="container-site grid grid-cols-3 items-center gap-3 py-4 md:py-[21px]">
          {/* account */}
          <div>
            <button
              type="button"
              aria-label="Account"
              onClick={() => setAccountOpen(true)}
              className="flex h-[45px] w-[45px] items-center justify-center rounded-full border border-[#eee] text-[#060606] transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-white/15 dark:text-white"
            >
              <User className="h-[18px] w-[18px]" />
            </button>
          </div>

          {/* logo */}
          <Link href="/" className="justify-self-center text-center leading-tight">
            <span className="block text-[26px] font-bold leading-tight text-[#060606] dark:text-white sm:text-[32px]">
              Grocery Mart
            </span>
            <span className="block text-[10px] font-light uppercase leading-tight tracking-[0.5px] text-[#060606] dark:text-gray-300 sm:text-[13px]">
              Online Grocery Shopping
            </span>
          </Link>

          {/* search + cart */}
          <div className="flex items-center justify-end gap-4 sm:gap-6">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link
              href="/cart"
              aria-label={`Cart (${totalItems} items)`}
              className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full bg-primary-500/10 text-primary-500 transition-colors hover:bg-primary-500 hover:text-white"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* navigation */}
      <nav className="sticky top-0 z-50 bg-secondary-600">
        <div className="container-site relative flex h-16 items-center justify-center lg:h-20">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="absolute left-[15px] top-1/2 -translate-y-1/2 text-white lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <ul className="hidden items-center lg:flex">
            <li className="px-[15px]">
              <Link
                href="/"
                className={`block border-b py-1 text-[16px] font-medium uppercase tracking-[0.5px] text-white transition-colors hover:border-white/60 ${
                  isActive("/") ? "border-white/60" : "border-transparent"
                }`}
              >
                Home
              </Link>
            </li>

            {/* products mega menu */}
            <li className="group relative px-[15px]">
              <Link
                href="/shop"
                aria-haspopup="true"
                className={`flex items-center gap-1 border-b py-1 text-[16px] font-medium uppercase tracking-[0.5px] text-white transition-colors hover:border-white/60 ${
                  productsActive ? "border-white/60" : "border-transparent"
                }`}
              >
                Products
                <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
              </Link>

              <div className="invisible absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 translate-y-2 rounded-b-lg border border-[#eee] bg-white p-8 opacity-0 shadow-[0_1px_20px_rgba(12,12,12,0.06)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 dark:border-white/10 dark:bg-navy-900">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <h6 className="mb-3 border-b border-[#eee] pb-2 text-2xl font-medium capitalize text-secondary-600 dark:border-white/10 dark:text-secondary-300">
                      Kitchen
                    </h6>
                    <ul className="space-y-3">
                      {CATEGORIES.slice(0, 2).map((category) => (
                        <li key={category}>
                          <Link
                            href={`/shop?category=${encodeURIComponent(category)}`}
                            className="text-base font-semibold text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                          >
                            {category}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h6 className="mb-3 border-b border-[#eee] pb-2 text-2xl font-medium capitalize text-secondary-600 dark:border-white/10 dark:text-secondary-300">
                      Fresh
                    </h6>
                    <ul className="space-y-3">
                      {CATEGORIES.slice(2).map((category) => (
                        <li key={category}>
                          <Link
                            href={`/shop?category=${encodeURIComponent(category)}`}
                            className="text-base font-semibold text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                          >
                            {category}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href="/shop"
                          className="text-base font-semibold text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                        >
                          Shop All <span className="ml-1 bg-primary-500 px-1.5 py-0.5 text-xs text-white">New</span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold text-[#060606] dark:text-white">
                      30%<span className="block text-primary-500">Off/-</span>
                    </p>
                    <Image
                      src="/images/template/nav.png"
                      alt="Grocery Mart offer"
                      width={190}
                      height={150}
                      className="ml-auto mt-3 h-auto w-[170px] object-contain"
                    />
                  </div>
                </div>
              </div>
            </li>

            <li className="px-[15px]">
              <Link
                href="/about"
                className={`block border-b py-1 text-[16px] font-medium uppercase tracking-[0.5px] text-white transition-colors hover:border-white/60 ${
                  isActive("/about") ? "border-white/60" : "border-transparent"
                }`}
              >
                About Us
              </Link>
            </li>

            {/* pages dropdown */}
            <li className="group relative px-[15px]">
              <Link
                href="/about"
                aria-haspopup="true"
                className={`flex items-center gap-1 border-b py-1 text-[16px] font-medium uppercase tracking-[0.5px] text-white transition-colors hover:border-white/60 ${
                  pagesActive ? "border-white/60" : "border-transparent"
                }`}
              >
                Pages
                <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
              </Link>

              <div className="invisible absolute left-1/2 top-full z-50 w-[230px] -translate-x-1/2 translate-y-2 rounded-b-lg border border-[#eee] bg-white py-3 opacity-0 shadow-[0_1px_20px_rgba(12,12,12,0.06)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 dark:border-white/10 dark:bg-navy-900">
                {pages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className="block px-6 py-1.5 text-base font-semibold text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                  >
                    {page.label}
                  </Link>
                ))}
              </div>
            </li>

            <li className="px-[15px]">
              <Link
                href="/contact"
                className={`block border-b py-1 text-[16px] font-medium uppercase tracking-[0.5px] text-white transition-colors hover:border-white/60 ${
                  isActive("/contact") ? "border-white/60" : "border-transparent"
                }`}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="absolute right-[15px] top-1/2 -translate-y-1/2 text-white transition-opacity hover:opacity-70"
          >
            {theme === "dark" ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>

        {open && (
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/15 bg-white lg:hidden dark:bg-navy-900">
            <div className="container-site py-5">
              <Link href="/" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                Home
              </Link>
              <p className="mt-4 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                Products
              </p>
              <div className="mt-1 border-l border-[#eee] pl-4 dark:border-white/15">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category}
                    href={`/shop?category=${encodeURIComponent(category)}`}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 text-sm text-[#363636] dark:text-gray-300"
                  >
                    {category}
                  </Link>
                ))}
                <Link href="/shop" onClick={() => setOpen(false)} className="block py-1.5 text-sm text-[#363636] dark:text-gray-300">
                  Shop All
                </Link>
              </div>
              <Link href="/about" onClick={() => setOpen(false)} className="mt-4 block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                About Us
              </Link>
              <Link href="/faq" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                FAQ&apos;s
              </Link>
              <Link href="/cart" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                Cart
              </Link>
              <Link href="/checkout" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                Checkout
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white">
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* search overlay */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4"
        >
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute right-6 top-6 text-4xl text-white transition-opacity hover:opacity-70"
          >
            &times;
          </button>
          <form
            action="/shop"
            method="get"
            onSubmit={() => setSearchOpen(false)}
            className="flex w-full max-w-[700px] overflow-hidden rounded-lg"
          >
            <input
              type="search"
              name="search"
              autoFocus
              required
              placeholder="Enter Keyword..."
              aria-label="Search products"
              className="h-[76px] w-full bg-white px-7 text-xl text-[#555] outline-none sm:text-2xl"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="flex w-[80px] shrink-0 items-center justify-center bg-primary-500 text-white transition-colors hover:bg-secondary-600"
            >
              <Search className="h-7 w-7" />
            </button>
          </form>
        </div>
      )}

      {/* account modal */}
      {accountOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Account"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
        >
          <div className="relative w-full max-w-[560px] rounded-lg bg-white p-8 shadow-2xl dark:bg-navy-800">
            <button
              type="button"
              aria-label="Close account dialog"
              onClick={() => setAccountOpen(false)}
              className="absolute right-4 top-3 text-3xl leading-none text-gray-400 hover:text-primary-500"
            >
              &times;
            </button>

            <div className="mb-6 flex gap-6 border-b border-[#eee] dark:border-white/10">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className={`border-b-2 pb-2 text-base font-semibold transition-colors ${
                  authTab === "login"
                    ? "border-primary-500 text-primary-500"
                    : "border-transparent text-gray-500 hover:text-primary-500"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                className={`border-b-2 pb-2 text-base font-semibold transition-colors ${
                  authTab === "register"
                    ? "border-primary-500 text-primary-500"
                    : "border-transparent text-gray-500 hover:text-primary-500"
                }`}
              >
                Register
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                setAccountOpen(false);
              }}
              className="space-y-4"
            >
              {authTab === "register" && (
                <input type="text" placeholder="Name" required className="form-field" />
              )}
              <input
                type="email"
                placeholder="Email Address"
                required
                className="form-field"
              />
              <input
                type="password"
                placeholder="Password"
                required
                className="form-field"
              />
              {authTab === "register" && (
                <input
                  type="password"
                  placeholder="Confirm Password"
                  required
                  className="form-field"
                />
              )}
              <button type="submit" className="btn-primary w-full">
                {authTab === "login" ? "Sign in" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
