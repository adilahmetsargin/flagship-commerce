"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { productFormSchema, type ProductFormValues } from "@/lib/validations/product";

const defaultValues: ProductFormValues = {
  name: "",
  slug: "",
  description: "",
  category: "audio",
  price: 0,
  compareAtPrice: "",
  inventory: 0,
  imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
  tags: "",
  featured: false
};

export function ProductForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues
  });

  const onSubmit = async (values: ProductFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    toast.success(`${values.name} saved`);
    reset(defaultValues);
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-lg border bg-card p-5 shadow-soft">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <Input {...register("name")} placeholder="Product name" />
        </Field>
        <Field label="Slug" error={errors.slug?.message}>
          <Input {...register("slug")} placeholder="product-slug" />
        </Field>
      </div>
      <Field label="Description" error={errors.description?.message}>
        <Input {...register("description")} placeholder="Short product story" />
      </Field>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Category" error={errors.category?.message}>
          <Select {...register("category")}>
            <option value="audio">audio</option>
            <option value="wearables">wearables</option>
            <option value="desk">desk</option>
            <option value="bags">bags</option>
          </Select>
        </Field>
        <Field label="Price" error={errors.price?.message}>
          <Input type="number" step="0.01" {...register("price")} />
        </Field>
        <Field label="Inventory" error={errors.inventory?.message}>
          <Input type="number" {...register("inventory")} />
        </Field>
      </div>
      <Field label="Image URL" error={errors.imageUrl?.message}>
        <Input {...register("imageUrl")} />
      </Field>
      <Field label="Tags" error={errors.tags?.message}>
        <Input {...register("tags")} placeholder="wireless, premium, desk" />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...register("featured")} />
        Featured product
      </label>
      <Button disabled={isSubmitting} type="submit">
        {isSubmitting ? "Saving..." : "Save product"}
      </Button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      {children}
      {error ? <span className="text-xs font-normal text-destructive">{error}</span> : null}
    </label>
  );
}
