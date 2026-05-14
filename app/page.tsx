import { ProductGrid } from "@/components/products/product-grid";

export default function HomePage() {
  return (
    <>
      <section className="border-b">
        <div className="container grid gap-8 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Portfolio flagship</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-normal md:text-6xl">
              Premium commerce, built like a real production system.
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Browse, filter, add to cart and simulate checkout through a modern Next.js 14 architecture.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-soft">
            <dl className="grid grid-cols-2 gap-6">
              <div>
                <dt className="text-sm text-muted-foreground">Conversion UX</dt>
                <dd className="mt-2 text-3xl font-semibold">Fast</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Admin ready</dt>
                <dd className="mt-2 text-3xl font-semibold">RBAC</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Testing</dt>
                <dd className="mt-2 text-3xl font-semibold">80%+</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Data layer</dt>
                <dd className="mt-2 text-3xl font-semibold">Supabase</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <ProductGrid />
    </>
  );
}
