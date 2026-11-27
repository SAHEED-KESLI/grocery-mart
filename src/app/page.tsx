import Link from "next/link";
import Image from "next/image";
import { Truck, BadgeCheck, RotateCcw, Headphones } from "lucide-react";
import { products, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const categoryEmoji: Record<string, string> = {
  Fruits: "🍎",
  Vegetables: "🥕",
  Dairy: "🥛",
  Bakery: "🍞",
  Drinks: "🥤",
  Snacks: "🍿",
};

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    text: "On all orders above ₦10,000.",
  },
  {
    icon: BadgeCheck,
    title: "Fresh & Quality",
    text: "Hand-picked produce every day.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    text: "Not happy? Return within 7 days.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    text: "We are here whenever you need us.",
  },
];

export default function HomePage() {
  const featured = products.filter((p) => p.isOnSale).slice(0, 4);

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden bg-brand-800">
        <Image
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000&auto=format&fit=crop"
          alt="Grocery aisle"
          fill
          priority
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/85 to-brand-700/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent-400">
            Start your daily online shopping!
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Stay home &amp; we will deliver your daily needs
          </h1>
          <p className="mt-5 max-w-xl text-lg text-brand-100">
            Fresh groceries, fair prices and fast delivery right to your door.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-full bg-accent-500 px-8 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-accent-600"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* categories */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Shop by Category
        </h2>
        <p className="mt-2 text-center text-gray-500">Browse our fresh departments</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/shop?category=${encodeURIComponent(category)}`}
              className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-brand-400 hover:shadow-md"
            >
              <span className="text-4xl">{categoryEmoji[category]}</span>
              <span className="font-semibold text-gray-800">{category}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* featured products */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Featured Products
              </h2>
              <p className="mt-2 text-gray-500">Deals you do not want to miss</p>
            </div>
            <Link
              href="/shop"
              className="font-semibold text-brand-600 transition hover:text-brand-700"
            >
              View All Products →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* features */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <feature.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
