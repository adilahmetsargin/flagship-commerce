"use client";

import Image from "next/image";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCartStore } from "@/lib/store/cart-store";
import { formatCurrency } from "@/lib/utils/format";

export function CartView() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCartStore();
  const checkout = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items })
      });
      if (!response.ok) {
        throw new Error("Checkout failed");
      }
      return response.json() as Promise<{ checkoutUrl: string }>;
    },
    onSuccess: () => {
      clearCart();
      toast.success("Payment simulated successfully");
    },
    onError: () => toast.error("Payment could not be simulated")
  });

  if (items.length === 0) {
    return (
      <section className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <p className="text-muted-foreground">Add a few products and come back to simulate checkout.</p>
        <Button asChild>
          <Link href="/">Continue shopping</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="container grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Cart</h1>
        {items.map((item) => (
          <article key={item.productId} className="grid grid-cols-[96px_1fr_auto] gap-4 rounded-lg border p-4">
            <div className="relative h-24 w-24 overflow-hidden rounded-md bg-muted">
              <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
            </div>
            <div className="space-y-2">
              <Link href={`/products/${item.slug}`} className="font-medium">
                {item.name}
              </Link>
              <p className="text-sm text-muted-foreground">{formatCurrency(item.price)}</p>
              <Input
                aria-label={`Quantity for ${item.name}`}
                type="number"
                min={1}
                value={item.quantity}
                className="w-24"
                onChange={(event) => updateQuantity(item.productId, Number(event.target.value))}
              />
            </div>
            <Button aria-label={`Remove ${item.name}`} variant="ghost" size="icon" onClick={() => removeItem(item.productId)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </article>
        ))}
      </div>
      <aside className="h-fit rounded-lg border bg-card p-6 shadow-soft">
        <div className="flex items-center justify-between border-b pb-4">
          <span className="font-medium">Subtotal</span>
          <span className="text-xl font-semibold">{formatCurrency(subtotal())}</span>
        </div>
        <p className="py-4 text-sm text-muted-foreground">
          Stripe integration is simulated for portfolio review. Replace this endpoint with Stripe Checkout in production.
        </p>
        <Button className="w-full" disabled={checkout.isPending} onClick={() => checkout.mutate()}>
          {checkout.isPending ? "Processing..." : "Simulate payment"}
        </Button>
      </aside>
    </section>
  );
}
