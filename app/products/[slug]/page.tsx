import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/products/add-to-cart-button";
import { getProductBySlug, products } from "@/lib/db/products";
import { formatCurrency } from "@/lib/utils/format";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {};
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [product.imageUrl]
    }
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="container grid gap-10 py-12 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
        <Image src={product.imageUrl} alt={product.name} fill priority className="object-cover" />
      </div>
      <div className="flex flex-col justify-center gap-6">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">{product.category}</p>
          <h1 className="text-4xl font-semibold tracking-normal">{product.name}</h1>
          <p className="text-2xl font-semibold">{formatCurrency(product.price)}</p>
          <p className="max-w-xl text-muted-foreground">{product.description}</p>
        </div>
        <AddToCartButton product={product} />
      </div>
    </section>
  );
}
