import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(120, { message: "Name must be less than 120 characters" }),
  slug: z
  .string()
  .min(3)
  .max(140)
  .transform((val) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  )
  .refine(
    (val) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(val),
    { message: "Invalid slug format" }
  ),

  tagline: z
    .string()
    .max(200, { message: "Tagline must be less than 200 characters" }),
  description: z.string().optional(),
  websiteUrl: z.string().min(1, { message: "Website URL is required" }),
  tags: z
    .string()
    .min(1, { message: "Tags are required" })
    .transform((val) => val.split(",").map((tag) => tag.trim().toLowerCase())),
});