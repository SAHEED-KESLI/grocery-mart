import Link from "next/link";
import { Leaf, MapPin, Phone, Mail } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* about */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold text-white">Grocery Mart</span>
            </div>
            <p className="text-sm leading-relaxed text-brand-200">
              Fresh groceries delivered to your door. Quality you can trust and
              prices you will love.
            </p>
          </div>

          {/* quick links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Shop", href: "/shop" },
                { label: "Cart", href: "/cart" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-accent-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* categories */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(category)}`}
                    className="transition hover:text-accent-400"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact info */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                10001, 5th Avenue, London, UK
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent-400" />
                +44-000-888-999
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent-400" />
                info@grocerymart.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-800 py-4 text-center text-xs text-brand-300">
        © 2026 Grocery Mart. All rights reserved.
      </div>
    </footer>
  );
}
