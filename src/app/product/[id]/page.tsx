import { notFound } from "next/navigation";
import { Suspense } from "react";
import { products } from "@/data/products";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";
import ProductDetail from "./product-detail";

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

async function ProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    notFound();
  }

  // Same-category products first, then fill with others so we always show 3.
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id,
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <PageBanner>
        Shop
        <span className="block text-primary-500">Single Page</span>
      </PageBanner>
      <Breadcrumb current={product.name} />
      <ProductDetail product={product} related={related} />
    </>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading product…</div>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
