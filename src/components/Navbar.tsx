"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import NavbarSearch from "@/components/NavbarSearch";
import NavbarAccount from "@/components/NavbarAccount";
import NavbarMegaMenu from "@/components/NavbarMegaMenu";
import NavbarMobileMenu from "@/components/NavbarMobileMenu";

const pages = [
  { label: "About Us", href: "/about#about" },
  { label: "FAQ's", href: "/faq#faq" },
  { label: "Shopping Cart", href: "/cart#cart" },
  { label: "Checkout", href: "/checkout#order" },
  { label: "Contact Us", href: "/contact#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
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
          <NavbarAccount />

          <Link href="/" className="justify-self-center text-center leading-tight">
            <span className="block text-[26px] font-bold leading-tight text-[#060606] dark:text-white sm:text-[32px]">
              Grocery Mart
            </span>
            <span className="block text-[10px] font-light uppercase leading-tight tracking-[0.5px] text-[#060606] dark:text-gray-300 sm:text-[13px]">
              Online Grocery Shopping
            </span>
          </Link>

          <div className="flex items-center justify-end gap-4 sm:gap-6">
            <NavbarSearch />
          </div>
        </div>
      </div>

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

            <li className="group relative px-[15px]">
              <NavbarMegaMenu
                productsActive={productsActive}
                setOpen={setOpen}
              />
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

          <div className="absolute right-[15px] top-1/2 flex -translate-y-1/2 items-center gap-1 sm:gap-2">
            <Link
              href="/cart"
              aria-label={`Shopping cart (${totalItems} ${
                totalItems === 1 ? "item" : "items"
              })`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
            >
              <ShoppingBag className="h-[19px] w-[19px]" />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold leading-none text-secondary-700 ring-2 ring-secondary-600">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            </Link>

            <span aria-hidden="true" className="h-5 w-px bg-white/25" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
            >
              {theme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </div>

        <NavbarMobileMenu open={open} setOpen={setOpen} />
      </nav>
    </>
  );
}
