import { z } from "zod";

export const categoryAddSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required.")
    .max(160, "Category name must be 160 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .max(500, "Description must be 500 characters or fewer."),
  image: z
    .custom<FileList>()
    .refine((files) => files && files.length > 0, "An image is required.")
    .refine(
      (files) => !files?.length || files[0].size <= 2 * 1024 * 1024,
      "Image must be less than 2MB",
    )
    .refine(
      (files) =>
        !files?.length || ["image/png", "image/jpeg"].includes(files[0].type),
      "Only PNG and JPG images are allowed",
    ),
});

export const categoryEditSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required.")
    .max(160, "Category name must be 160 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .max(500, "Description must be 500 characters or fewer."),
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
});

export type CategoryInput = z.infer<typeof categoryEditSchema>;
export type CategoryFormInput = z.input<typeof categoryEditSchema>;
