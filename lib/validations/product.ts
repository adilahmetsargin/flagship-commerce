import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and dashes"),
  description: z.string().min(20, "Description must be more descriptive"),
  category: z.enum(["audio", "wearables", "desk", "bags"]),
  price: z.coerce.number().positive("Price must be positive"),
  compareAtPrice: z.coerce.number().positive().optional().or(z.literal("")),
  inventory: z.coerce.number().int().min(0, "Inventory cannot be negative"),
  imageUrl: z.string().url("Use a valid image URL"),
  tags: z.string().default(""),
  featured: z.boolean().default(false)
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
