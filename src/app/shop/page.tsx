import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";
import ShopClient from "./shop-client";

export default function ShopPage() {
  return (
    <>
      <PageBanner>
        Top Selling
        <span className="block text-[#ff5063]">Kitchen Products</span>
        <span className="block">Flat 25% Discount</span>
      </PageBanner>
      <Breadcrumb current="Products" />
      <Suspense
        fallback={
          <div className="container-site py-20 text-center text-[#999] dark:text-gray-400">
            Loading shop…
          </div>
        }
      >
        <ShopClient />
      </Suspense>
    </>
  );
}
