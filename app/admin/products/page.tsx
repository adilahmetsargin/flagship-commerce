import type { Metadata } from "next";
import Image from "next/image";
import { products } from "@/lib/db/products";
import { formatCurrency } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Products"
};

export default function AdminProductsPage() {
  return (
    <section className="container space-y-6 py-10">
      <div>
        <p className="text-sm text-muted-foreground">CRUD-ready catalog table</p>
        <h1 className="text-3xl font-semibold">Products</h1>
      </div>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left">
            <tr>
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="flex items-center gap-3 p-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-md bg-muted">
                    <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                  </div>
                  <span className="font-medium">{product.name}</span>
                </td>
                <td className="p-4 text-muted-foreground">{product.category}</td>
                <td className="p-4">{formatCurrency(product.price)}</td>
                <td className="p-4">{product.inventory}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
