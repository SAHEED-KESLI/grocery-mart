import { Suspense } from "react";
import ShopClient from "./shop-client";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-gray-500">
          Loading shop…
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
