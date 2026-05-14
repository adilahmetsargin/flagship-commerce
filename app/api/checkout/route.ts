import { NextResponse } from "next/server";
import type { CartItem } from "@/types";

export async function POST(request: Request) {
  const body = (await request.json()) as { items?: CartItem[] };

  if (!body.items?.length) {
    return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
  }

  const total = body.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return NextResponse.json({
    id: `chk_${Date.now()}`,
    checkoutUrl: "/cart?checkout=success",
    total,
    provider: "stripe-simulated"
  });
}
