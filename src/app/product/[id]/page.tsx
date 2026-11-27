import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductDetail from "./product-detail";

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({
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

  return <ProductDetail product={product} related={related} />;
}
