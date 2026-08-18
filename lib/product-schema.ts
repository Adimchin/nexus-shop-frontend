import { z } from "zod";

const optionalPrice = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.number().nonnegative("Discounted price cannot be negative.").optional(),
);

const checkbox = z.preprocess(
  (value) => value === true || value === "on",
  z.boolean(),
);

export const productSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Product name is required.")
      .max(160, "Product name must be 160 characters or fewer."),
    description: z
      .string()
      .trim()
      .min(1, "Description is required.")
      .max(5_000, "Description must be 5,000 characters or fewer."),
    regularPrice: z.coerce
      .number()
      .positive("Regular price must be greater than zero."),
    discountedPrice: optionalPrice,
    stock: z.coerce
      .number()
      .int("Available stock must be a whole number.")
      .nonnegative("Available stock cannot be negative."),
    isPublished: checkbox,
    isFeatured: checkbox,
  })
  .refine(
    ({ discountedPrice, regularPrice }) =>
      discountedPrice === undefined || discountedPrice <= regularPrice,
    {
      message: "Discounted price cannot be greater than the regular price.",
      path: ["discountedPrice"],
    },
  );

export type ProductInput = z.infer<typeof productSchema>;
