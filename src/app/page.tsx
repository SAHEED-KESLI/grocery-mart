import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import HomeProductTabs from "@/components/HomeProductTabs";
import SectionTitle from "@/components/SectionTitle";

const brands = ["tb1", "tb2", "tb3", "tb4", "tb5"];

export default function HomePage() {
  const topProducts = products.slice(0, 8);

  return (
    <>
      {/* hero */}
      <section className="grid min-h-[80vh] items-center bg-[url('/images/template/banner8.jpg')] bg-cover bg-center py-12">
        <div className="container-site">
          <div className="grid items-center gap-10 py-4 md:grid-cols-2">
            <div>
              <p className="mb-1 text-[15px] uppercase text-white">
                Start your daily online shopping!
              </p>
              <h1 className="mb-6 text-[40px] font-bold leading-[1.2] text-white md:text-[48px] md:leading-[58px]">
                Stay home &amp; we will deliver your daily need&apos;s
              </h1>
              <div className="mt-8 flex items-center">
                <Link href="/shop" className="btn-primary">
                  Shop Now
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[597px]">
              <Image
                src="/images/template/banner-img.png"
                alt="Grocery Mart products"
                width={705}
                height={354}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* banner-bottom: video + category tabs */}
      <section className="py-12 lg:py-24">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-lg">
                <Image
                  src="/images/template/image1.jpg"
                  alt="Grocery Mart video"
                  width={640}
                  height={640}
                  className="h-auto w-full object-cover"
                />
                <a
                  href="https://player.vimeo.com/video/106183791?h=b24e6f79f8"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Play video"
                  className="absolute inset-0 grid place-items-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-primary-500 shadow-lg transition-transform hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <HomeProductTabs />
            </div>
          </div>
        </div>
      </section>

      {/* cashback promo */}
      <div className="grid md:grid-cols-12">
        <div className="flex min-h-[360px] items-center justify-end bg-[url('/images/template/bgs1.jpg')] bg-cover bg-center md:col-span-7 md:min-h-[400px]">
          <div className="px-6 py-12 text-right md:pr-[5em]">
            <h3 className="text-[14px] capitalize text-[#212121]">
              Free Delivery
              <span className="mt-1 block text-[2.5em] font-bold leading-none text-primary-500 md:text-[3em]">
                20% <i className="not-italic text-[#222]">Cashback</i>
              </span>
            </h3>
            <Link href="/shop" className="btn-primary mt-6">
              Shop Now
            </Link>
          </div>
        </div>
        <div className="relative flex min-h-[360px] items-center justify-center bg-[url('/images/template/bgs2.jpg')] bg-cover bg-center md:col-span-5 md:min-h-[400px]">
          <div className="absolute inset-0 bg-[#0c0c0c]/20" />
          <h4 className="relative max-w-[200px] rounded-lg border-2 border-white bg-[#222] px-5 py-5 text-center text-[16px] font-bold uppercase text-white">
            Organic Foods
          </h4>
        </div>
      </div>

      {/* special deals */}
      <section className="py-12 lg:py-16">
        <div className="container-site">
          <SectionTitle>Special Deals</SectionTitle>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="relative overflow-hidden rounded-lg">
                <Image
                  src="/images/template/bgs3.jpg"
                  alt="Best products deal"
                  width={690}
                  height={310}
                  className="h-auto w-full"
                />
                <div className="absolute right-[5%] top-[5%] flex h-[100px] w-[100px] flex-col items-center justify-center rounded-full bg-secondary-500">
                  <h4 className="text-[1.5em] font-bold leading-tight text-white">
                    30%
                    <span className="block">Off/-</span>
                  </h4>
                </div>
                <div className="absolute left-[10%] top-1/2 -translate-y-1/2">
                  <h4 className="text-[1.5em] font-bold uppercase leading-tight text-white md:text-[2em]">
                    We Offer <span className="block pl-4">Best Products</span>
                  </h4>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg">
                <Image
                  src="/images/template/bgs5.jpg"
                  alt="Best store for groceries"
                  width={690}
                  height={385}
                  className="h-auto w-full"
                />
                <div className="absolute left-[10%] top-1/2 -translate-y-1/2">
                  <h4 className="text-[1.5em] font-bold uppercase leading-tight text-white md:text-[2em]">
                    Best Store <span className="block pl-4">For Groceries</span>
                  </h4>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg lg:col-span-5">
              <Image
                src="/images/template/bgs4.jpg"
                alt="Big deals"
                width={400}
                height={600}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-[20%] top-[8%]">
                <h4 className="text-[2em] uppercase leading-tight text-white">
                  Big <span className="font-bold">Deals</span>
                </h4>
                <div className="mt-4 text-right">
                  <h4 className="text-[1.75em] font-bold text-primary-500">
                    save up to
                  </h4>
                  <h5 className="text-[2.5em] font-extrabold uppercase leading-tight text-primary-500">
                    30%
                  </h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* top products */}
      <section className="py-12 lg:py-16">
        <div className="container-site">
          <SectionTitle>Top Products</SectionTitle>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {topProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                align="center"
                portrait
                showBadge
              />
            ))}
          </div>
        </div>
      </section>

      {/* top brands */}
      <section className="py-12 lg:py-16">
        <div className="container-site">
          <SectionTitle>Top Brands</SectionTitle>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {brands.map((brand) => (
              <Image
                key={brand}
                src={`/images/template/${brand}.png`}
                alt="Company logo"
                width={200}
                height={85}
                className="h-[60px] w-auto object-contain opacity-90"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
