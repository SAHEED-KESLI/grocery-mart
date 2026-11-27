"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/data/products";

const MEGA_COLUMNS = [
  {
    heading: "Kitchen",
    categories: CATEGORIES.slice(0, 2),
  },
  {
    heading: "Fresh",
    categories: CATEGORIES.slice(2),
  },
];

export default function NavbarMegaMenu({
  productsActive,
  setOpen,
}: {
  productsActive: boolean;
  setOpen: (open: boolean) => void;
}) {
  return (
    <>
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
          {MEGA_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h6 className="mb-3 border-b border-[#eee] pb-2 text-2xl font-medium capitalize text-secondary-600 dark:border-white/10 dark:text-secondary-300">
                {column.heading}
              </h6>
              <ul className="space-y-3">
                {column.categories.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(category)}`}
                      onClick={() => setOpen(false)}
                      className="text-base font-semibold text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="text-right">
            <p className="text-xl font-semibold text-[#060606] dark:text-white">
              30%<span className="block text-primary-500">Off/-</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
