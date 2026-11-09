import { z } from "zod";

const optionalPrice = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce
    .number()
    .nonnegative("Discounted price cannot be negative.")
    .optional(),
);

const checkbox = z.preprocess(
  (value) => value === true || value === "on",
  z.boolean(),
);

export const productEditSchema = z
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
    category: z
      .string()
      .trim()
      .min(1, "Category is required.")
      .max(160, "Category must be 160 characters or fewer."),
    price: z.coerce
      .number()
      .min(1, "Regular price required.")
      .positive("Regular price must be greater than zero."),
    image: z
      .custom<FileList>()
      .optional()
      .refine(
        (files) =>
          !files || files.length === 0 || files[0].size <= 2 * 1024 * 1024,
        "Image must be less than 2MB",
      )
      .refine(
        (files) =>
          !files?.length || ["image/png", "image/jpeg"].includes(files[0].type),
        "Only PNG and JPG images are allowed",
      ),
    discountedPrice: optionalPrice,
    stock: z.coerce
      .number()
      .int("Available stock must be a whole number.")
      .min(1, "stock number is required.")
      .nonnegative("Available stock cannot be negative."),
    published: checkbox,
    featured: checkbox,
  })
  .refine(
    ({ discountedPrice, price }) =>
      discountedPrice === undefined || discountedPrice <= price,
    {
      message: "Discounted price cannot be greater than the regular price.",
      path: ["discountedPrice"],
    },
  );

  export const productAddSchema = z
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
    category: z
      .string()
      .trim()
      .min(1, "Category is required.")
      .max(160, "Category must be 160 characters or fewer."),
    price: z.coerce
      .number()
      .min(1, "Regular price required.")
      .positive("Regular price must be greater than zero."),
    image: z
      .custom<FileList>()
      .refine(
        (files) => files.length > 0,
        "An image is required.",
      )
      .refine(
        (files) => files[0].size <= 2 * 1024 * 1024,
        "Image must be less than 2MB",
      )
      .refine(
        (files) => ["image/png", "image/jpeg"].includes(files[0].type),
        "Only PNG and JPG images are allowed",
      ),
    discountedPrice: optionalPrice,
    stock: z.coerce
      .number()
      .int("Available stock must be a whole number.")
      .min(1, "stock number is required.")
      .nonnegative("Available stock cannot be negative."),
    published: checkbox,
    featured: checkbox,
  })
  .refine(
    ({ discountedPrice, price }) =>
      discountedPrice === undefined || discountedPrice <= price,
    {
      message: "Discounted price cannot be greater than the regular price.",
      path: ["discountedPrice"],
    },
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
    category: z
      .string()
      .trim()
      .min(1, "Category is required.")
      .max(160, "Category must be 160 characters or fewer."),
    price: z.coerce
      .number()
      .min(1, "Regular price required.")
      .positive("Regular price must be greater than zero."),
    image: z
      .custom<FileList>()
      .optional()
      .refine(
        (files) =>
          !files || files.length === 0 || files[0].size <= 2 * 1024 * 1024,
        "Image must be less than 2MB",
      )
      .refine(
        (files) =>
          !files?.length || ["image/png", "image/jpeg"].includes(files[0].type),
        "Only PNG and JPG images are allowed",
      ),
    discountedPrice: optionalPrice,
    stock: z.coerce
      .number()
      .int("Available stock must be a whole number.")
      .min(1, "stock number is required.")
      .nonnegative("Available stock cannot be negative."),
    published: checkbox,
    featured: checkbox,
  })
  .refine(
    ({ discountedPrice, price }) =>
      discountedPrice === undefined || discountedPrice <= price,
    {
      message: "Discounted price cannot be greater than the regular price.",
      path: ["discountedPrice"],
    },
  );

export type ProductInput = z.infer<typeof productSchema>;
export type ProductFormInput = z.input<typeof productSchema>;
