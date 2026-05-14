import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { ProductForm } from "@/components/admin/product-form";
import { Button } from "@/components/ui/button";
import { getDemoSession } from "@/lib/auth/session";
import { products } from "@/lib/db/products";
import { formatCurrency } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Admin Dashboard"
};

export default function AdminPage() {
  const user = getDemoSession("admin");
  const totalInventory = products.reduce((sum, product) => sum + product.inventory, 0);
  const catalogValue = products.reduce((sum, product) => sum + product.inventory * product.price, 0);

  return (
    <section className="container space-y-8 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
          <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
        </div>
        <Button asChild variant="outline">
          <Link href="/admin/products">Manage products</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Metric label="Products" value={String(products.length)} />
        <Metric label="Inventory" value={String(totalInventory)} />
        <Metric label="Catalog value" value={formatCurrency(catalogValue)} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <AnalyticsChart products={products} />
        <ProductForm />
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-soft">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
