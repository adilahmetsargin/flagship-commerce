import { NextResponse } from "next/server";
import { listProducts } from "@/lib/db/products";
import type { ProductCategory } from "@/types";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  return NextResponse.json(
    listProducts({
      query: searchParams.get("query") ?? undefined,
      category: (searchParams.get("category") as ProductCategory | "all" | null) ?? "all",
      inStock: searchParams.get("inStock") === "true",
      page: Number(searchParams.get("page") ?? 1),
      limit: Number(searchParams.get("limit") ?? 6)
    })
  );
}
