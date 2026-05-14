"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AddToCartButton } from "@/components/products/add-to-cart-button";
import { formatCurrency } from "@/lib/utils/format";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-lg border bg-card shadow-soft"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <Link href={`/products/${product.slug}`} className="font-semibold">
              {product.name}
            </Link>
            <span className="text-sm font-medium">{formatCurrency(product.price)}</span>
          </div>
          <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">
            {product.inventory > 0 ? `${product.inventory} in stock` : "Sold out"}
          </span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </motion.article>
  );
}
