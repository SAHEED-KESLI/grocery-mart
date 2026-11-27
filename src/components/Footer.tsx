"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Phone, Send } from "lucide-react";
import {
  FacebookIcon,
  GoogleIcon,
  PinterestIcon,
  TwitterIcon,
} from "@/components/SocialIcons";

const infoLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ's", href: "/faq" },
  { label: "Our Shop", href: "/shop" },
  { label: "Special Products", href: "/shop?category=Vegetables" },
];

const categoryLinks: { label: string; href: string }[] = [
  {
    label: "Fruits & Vegetables",
    href: `/shop?category=${encodeURIComponent("Vegetables")}`,
  },
  {
    label: "Meats & Seafood",
    href: `/shop?category=${encodeURIComponent("Seafood")}`,
  },
  {
    label: "Bakery & Pastry",
    href: `/shop?category=${encodeURIComponent("Bakery")}`,
  },
  {
    label: "Beverages",
    href: `/shop?category=${encodeURIComponent("Drinks")}`,
  },
  { label: "Breakfast & Dairy", href: `/shop?category=${encodeURIComponent("Dairy")}` },
];

const socials = [
  { name: "Facebook", Icon: FacebookIcon },
  { name: "Twitter", Icon: TwitterIcon },
  { name: "Google", Icon: GoogleIcon },
  { name: "Pinterest", Icon: PinterestIcon },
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
    <footer className="bg-white dark:bg-navy-900">
      {/* newsletter */}
      <div className="bg-secondary-600 py-12">
        <div className="container-site grid gap-5 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-[2em] font-bold leading-tight text-white">
              Newsletter
            </h3>
            <p className="mt-2 font-light text-[#ccc]">
              Excepteur sint occaecat cupidatat non proident, sunt.
            </p>
          </div>
          <div>
            <form
              onSubmit={handleSubscribe}
              className="flex w-full overflow-hidden rounded-[20px]"
            >
              <input
                type="email"
                required
                placeholder="Email"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-white px-4 py-[10px] text-base text-[#363636] outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex w-[15%] min-w-[64px] shrink-0 items-center justify-center bg-primary-500 px-4 text-white transition-colors duration-500 hover:bg-primary-600"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p
                role="status"
                className="mt-3 text-sm font-semibold text-white"
              >
                Subscribed! Thank you.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* columns */}
      <div className="container-site py-4 pt-5">
        <div className="grid gap-x-[30px] gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {/* contact */}
          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="space-y-[18px] text-[15px]">
              <li className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-600/10 text-secondary-600 dark:bg-white/10 dark:text-secondary-300">
                  <MapPin className="h-[17px] w-[17px]" />
                </span>
                <span className="text-[#363636] dark:text-gray-300">
                  London, 235 Terry, 10001
                </span>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-600/10 text-secondary-600 dark:bg-white/10 dark:text-secondary-300">
                  <Mail className="h-[17px] w-[17px]" />
                </span>
                <a
                  href="mailto:info@example.com"
                  className="text-[#363636] transition-colors hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-400"
                >
                  info@example.com
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-600/10 text-secondary-600 dark:bg-white/10 dark:text-secondary-300">
                  <Phone className="h-[17px] w-[17px]" />
                </span>
                <a
                  href="tel:+44000888999"
                  className="text-[#363636] transition-colors hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-400"
                >
                  +44-000-888-999
                </a>
              </li>
            </ul>
          </div>

          {/* information */}
          <div>
            <h3 className="footer-heading">Information</h3>
            <ul className="space-y-[15px]">
              {infoLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="arrow-link">
                    <ChevronRight className="h-3 w-3 text-secondary-600 dark:text-secondary-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* categories */}
          <div>
            <h3 className="footer-heading">Category</h3>
            <ul className="space-y-[15px]">
              {categoryLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="arrow-link">
                    <ChevronRight className="h-3 w-3 text-secondary-600 dark:text-secondary-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* profile */}
          <div>
            <h3 className="footer-heading">Profile</h3>
            <ul className="space-y-[15px]">
              <li>
                <Link href="/" className="arrow-link">
                  <ChevronRight className="h-3 w-3 text-secondary-600 dark:text-secondary-300" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="arrow-link">
                  <ChevronRight className="h-3 w-3 text-secondary-600 dark:text-secondary-300" />
                  Today&apos;s Deals
                </Link>
              </li>
              <li>
                <Link href="/cart" className="arrow-link">
                  <ChevronRight className="h-3 w-3 text-secondary-600 dark:text-secondary-300" />
                  Shopping Cart
                </Link>
              </li>
            </ul>

            <h4 className="mb-3 mt-6 text-[17px] font-semibold capitalize text-[#060606] dark:text-white">
              Follow Us
            </h4>
            <ul className="flex gap-[6px]">
              {socials.map(({ name, Icon }) => (
                <li key={name}>
                  <a
                    href="#"
                    aria-label={name}
                    className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#060606]/10 text-[#060606] transition-colors hover:bg-secondary-600 hover:text-white dark:bg-white/10 dark:text-white dark:hover:bg-secondary-600"
                  >
                    <Icon className="h-[15px] w-[15px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* copyright */}
      <div className="mt-4 border-t border-[#eee] dark:border-white/10">
        <div className="container-site">
          <p className="my-8 text-center text-[15px] text-[#363636] dark:text-gray-400">
            &copy; 2026 Grocery Mart. All rights reserved. Design by{" "}
            <a
              href="https://w3layouts.com/"
              target="_blank"
              rel="noreferrer"
              className="text-secondary-600 transition-colors hover:text-primary-500 dark:text-secondary-300"
            >
              W3Layouts
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
