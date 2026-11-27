"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Send,
} from "lucide-react";
import { CATEGORIES } from "@/data/products";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const socials = [
  { name: "Facebook", Icon: FacebookIcon },
  { name: "Twitter", Icon: TwitterIcon },
  { name: "Instagram", Icon: InstagramIcon },
  { name: "Linkedin", Icon: LinkedinIcon },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Cart", href: "/cart" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubscribed(true);
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-white text-gray-700 dark:bg-navy-900 dark:text-gray-300">
      {/* newsletter */}
      <div className="bg-secondary-600 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-2xl font-bold">Newsletter</h3>
            <p className="mt-2 text-secondary-100">
              Excepteur sint occaecat cupidatat non proident, sunt.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex">
            <input
              type="email"
              required
              placeholder="Email"
              className="w-full rounded-l-md border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="rounded-r-md bg-primary-500 px-5 text-white transition hover:bg-primary-600"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          {subscribed && (
            <p role="status" className="text-sm font-semibold text-secondary-100 md:col-span-2">
              Subscribed! Thank you.
            </p>
          )}
        </div>
      </div>

      {/* columns */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* about */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold text-gray-900 dark:text-white">
                Grocery Mart
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              Fresh groceries delivered to your door. Quality you can trust and
              prices you will love.
            </p>
          </div>

          {/* quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Quick Links
            </h3>
            <span className="mb-4 mt-1 block h-0.5 w-10 bg-secondary-600" />
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-gray-500 transition hover:text-primary-500 dark:text-gray-400"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-secondary-500" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Categories
            </h3>
            <span className="mb-4 mt-1 block h-0.5 w-10 bg-secondary-600" />
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(category)}`}
                    className="inline-flex items-center gap-1 text-gray-500 transition hover:text-primary-500 dark:text-gray-400"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-secondary-500" />
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Contact Info
            </h3>
            <span className="mb-4 mt-1 block h-0.5 w-10 bg-secondary-600" />
            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary-500" />
                10001, 5th Avenue, London, UK
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-secondary-500" />
                +44-000-888-999
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-secondary-500" />
                info@grocerymart.com
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              {socials.map(({ name, Icon }) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-secondary-600 hover:text-white dark:bg-navy-800 dark:text-gray-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* copyright */}
      <div className="border-t border-gray-100 py-4 text-center text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
        © 2026 Grocery Mart. All rights reserved. Design by{" "}
        <a
          href="https://w3layouts.com/"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-primary-500"
        >
          W3Layouts
        </a>
      </div>
    </footer>
  );
}
