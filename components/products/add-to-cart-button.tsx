"use client";

import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import type { Product } from "@/types";

export function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const disabled = product.inventory <= 0;

  return (
    <Button
      disabled={disabled}
      onClick={() => {
        addItem(product);
        toast.success(`${product.name} added to cart`);
      }}
    >
      <ShoppingCart className="h-4 w-4" />
      {disabled ? "Out of stock" : "Add to cart"}
    </Button>
  );
}
