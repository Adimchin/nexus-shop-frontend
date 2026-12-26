"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import {
  categoryAddSchema,
  categoryEditSchema,
  type CategoryFormInput,
  type CategoryInput,
} from "@/lib/zod/category-schema";
import { createCategory, updateCategory } from "@/lib/category-actions";
import { DisplayModal } from "@/components/shared/DisplayModal";
import { removeImage, uploadImage } from "@/utils/uploadImage";
import { getStoragePath } from "@/utils/getStoragePath";

type Status = string | null | undefined;

interface CategoryFormProp {
  mode?: "add" | "edit";
  category?: {
    name: string;
    description: string;
    img_url: string;
  };
  id?: string;
}

export function CategoryForm({ mode = "add", category, id }: CategoryFormProp) {
  const [loading, setLoading] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(() =>
    category ? category.img_url : null,
  );
  const [status, setStatus] = useState<Status>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormInput, unknown, CategoryInput>({
    resolver: zodResolver(
      mode === "edit" ? categoryEditSchema : categoryAddSchema,
    ),
    defaultValues: category
      ? {
          name: category.name,
          description: category.description,
          image: undefined,
        }
      : {
          name: "",
          description: "",
          image: undefined,
        },
  });

  const onFileUploadChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const convertedFile = URL.createObjectURL(selectedFile);
    setUploadedFile(convertedFile);
  };

  const onSubmit = async (data: CategoryInput) => {
    let imageUrl = category?.img_url;
    let fileName;

    if (data.image?.length) {
      const file = data.image[0];
      fileName = `${crypto.randomUUID()}-${file.name}`;

      setLoading(true);

      const uploadRes = await uploadImage(file, fileName, "categories");

      if (!uploadRes?.success || !uploadRes.publicUrl) {
        console.log("Error uploading category image:", uploadRes?.error);
        setStatus("Error uploading category image.");
        setLoading(false);
        return;
      }

      imageUrl = uploadRes.publicUrl;
    }

    setLoading(true);

    const { error, message } =
      mode === "add"
        ? await createCategory({
            name: data.name,
            description: data.description,
            img_url: String(imageUrl),
          })
        : await updateCategory(
            {
              name: data.name,
              description: data.description,
              img_url: String(imageUrl),
            },
            id,
          );

    if (error) {
      console.error("Error saving category:", error);
      if (fileName) {
        await removeImage([fileName], "categories");
      }
      setLoading(false);
      setStatus(error.message || "Error saving category.");
      return;
    }

    if (mode === "add") {
      reset();
      setUploadedFile(null);
    }

    if (mode === "edit" && fileName && category?.img_url.includes("/categories/")) {
      // Database update succeeded and the image was replaced. Now delete the old image.
      const oldImagePath = getStoragePath(category.img_url, "categories");

      try {
        await removeImage([oldImagePath], "categories");
      } catch (err) {
        console.error("Error deleting old image:", err);
      }
    }
    setLoading(false);
    setStatus(
      message ||
        (mode === "add"
          ? "Category added successfully!"
          : "Category updated successfully!"),
    );
  };

  const imageRegister = register("image");

  return (
    <main className="bg-slate-50 pb-8 pt-25 px-5 sm:ml-52.5 sm:pl-10 space-y-5 h-screen min-h-fit">
      {status && <DisplayModal message={status} setStatus={setStatus} />}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-16 relative">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-4xl mx-auto w-full space-y-6"
        >
          <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Category Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Category Name
                </label>
                <input
                  {...register("name")}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  aria-invalid={Boolean(errors.name)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                  placeholder="e.g., Audio, Electronics"
                  type="text"
                />
                {errors.name?.message && (
                  <p id="name-error" role="alert" className="mt-1 text-sm text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Description
                </label>
                <textarea
                  {...register("description")}
                  aria-describedby={
                    errors.description ? "description-error" : undefined
                  }
                  aria-invalid={Boolean(errors.description)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all resize-y"
                  placeholder="Brief description of products in this category..."
                  rows={4}
                />
                {errors.description?.message && (
                  <p
                    id="description-error"
                    role="alert"
                    className="mt-1 text-sm text-red-500"
                  >
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Media</h2>
            <label
              className="border-2 border-dashed border-slate-200 rounded-lg p-6 md:p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-all duration-200 cursor-pointer mb-4"
              id="dropzone"
            >
              <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">
                cloud_upload
              </span>
              <p className="text-sm font-medium text-slate-900 text-center">
                Select image to upload
              </p>
              <p className="text-sm text-slate-500 mt-1">PNG, JPG up to 2MB</p>
              <input
                type="file"
                accept="image/png,image/jpeg"
                {...imageRegister}
                className="hidden"
                onChange={(event) => {
                  imageRegister.onChange(event);
                  onFileUploadChange(event);
                }}
              />
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              {uploadedFile && (
                <div className="relative group w-50 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                  <Image
                    alt="category image"
                    className="w-full"
                    height={200}
                    src={uploadedFile}
                    unoptimized
                    width={200}
                  />
                </div>
              )}
            </div>
            {errors.image && (
              <p id="image-error" role="alert" className="mt-1 text-sm text-red-500">
                {errors.image.message}
              </p>
            )}
          </section>

          <div className="bg-white border-t border-slate-200 p-4 gap-4 shadow-sm max-w-min flex">
            <Link
              href="/admin/categories"
              className="w-full sm:w-auto px-6 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm font-medium hover:bg-slate-50 transition-colors duration-200 text-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors duration-200 flex items-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
              ) : (
                <Save size={16} />
              )}
              <span className="text-nowrap">
                {loading ? "Saving" : "Save"} Category
              </span>
            </button>
          </div>
        </form>
        <div className="h-24 md:h-12" />
      </div>
    </main>
  );
}
