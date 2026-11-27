"use client";

import Link from "next/link";
import { CATEGORIES } from "@/data/products";

const PAGES = [
  { label: "About Us", href: "/about" },
  { label: "FAQ's", href: "/faq" },
  { label: "Cart", href: "/cart" },
  { label: "Checkout", href: "/checkout" },
  { label: "Contact Us", href: "/contact" },
];

interface NavbarMobileMenuProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function NavbarMobileMenu({
  open,
  setOpen,
}: NavbarMobileMenuProps) {
  if (!open) return null;

  return (
    <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/15 bg-white lg:hidden dark:bg-navy-900">
      <div className="container-site py-5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white"
        >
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
          <Link
            href="/shop"
            onClick={() => setOpen(false)}
            className="block py-1.5 text-sm text-[#363636] dark:text-gray-300"
          >
            Shop All
          </Link>
        </div>
        {PAGES.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            onClick={() => setOpen(false)}
            className="block py-2 text-sm font-semibold uppercase text-[#060606] dark:text-white"
          >
            {page.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
