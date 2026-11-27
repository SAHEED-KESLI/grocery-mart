"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function NavbarSearch() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Search"
        onClick={() => setOpen(true)}
        className="text-[#060606] transition-colors hover:text-primary-500 dark:text-white"
      >
        <Search className="h-[18px] w-[18px]" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4"
        >
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setOpen(false)}
            className="absolute right-6 top-6 text-4xl text-white transition-opacity hover:opacity-70"
          >
            &times;
          </button>
          <form
            action="/shop"
            method="get"
            onSubmit={() => setOpen(false)}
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
    </>
  );
}
