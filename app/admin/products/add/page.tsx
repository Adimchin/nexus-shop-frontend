"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  productSchema,
  type ProductFormInput,
  type ProductInput,
} from "@/lib/zod/product-schema";
import { Save } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { addProduct } from "@/lib/product-actions";
import { supabase } from "@/lib/supabase";
import { ErrorDisplay } from "@/components/shared/ErrorDisplay";
import { BasicInformation } from "@/components/admin/products/add/BasicInformation";
import { ProductMedia } from "@/components/admin/products/add/ProductMedia";
import { PricingInventory } from "@/components/admin/products/add/PricingInventory";
import { PublishingPanel } from "@/components/admin/products/add/PublishingPanel";

async function uploadImage(
  productData: {
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    published: boolean;
    featured: boolean;
    discountedPrice?: number | undefined;
  },
  file: File,
  fileName: string,
) {
  try {
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("products")
      .upload(fileName, file);

    if (uploadError) {
      console.log("ERROR:", uploadError.message);
      return { success: false, error: uploadError.message };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("products").getPublicUrl(uploadData.path);

    return { success: true, publicUrl };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export default function AddProductsPage() {
  const [loading, setLoading] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [error, setError] = useState<string | null | undefined>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductInput>({
    resolver: zodResolver(productSchema),
  });

  const onFileUploadChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const convertedFile = URL.createObjectURL(selectedFile);
    setUploadedFile(convertedFile);
  };

  const onSubmit = async (data: ProductInput) => {
    const file = data.image[0];
    const fileName = `${crypto.randomUUID()}-${file.name}`;
    const { image, ...productData } = data;

    setLoading(true);

    const res = await uploadImage(productData, file, fileName);

    if (!res?.success) {
      console.log("Error uploading image:", res?.error);
      setError(`ERROR: ${res?.error}`);
      setLoading(false);
      return;
    }

    const addProductRes = await addProduct({ ...productData }, res.publicUrl);

    setLoading(false);

    if (!addProductRes?.success) {
      console.log("Error adding product:", addProductRes?.error);
      await supabase.storage.from("products").remove([fileName]);
      setError(addProductRes?.error);
      return;
    }

    setError("Product added successfully!");
  };

  const imageRegister = register("image");

  return (
    <main className="bg-slate-50 pb-8 pt-25 px-5 sm:ml-52.5 sm:pl-10 space-y-5 h-screen min-h-fit">
      {error && <ErrorDisplay message={error} setError={setError} />}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-16 relative">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 space-y-6 order-1 lg:order-none">
            <BasicInformation errors={errors} register={register} />
            <ProductMedia
              errors={errors}
              imageRegister={imageRegister}
              onFileUploadChange={onFileUploadChange}
              uploadedFile={uploadedFile}
            />
            <PricingInventory errors={errors} register={register} />
            <div className="bg-white border-t border-slate-200 p-4 gap-4 shadow-sm max-w-min hidden lg:flex">
              <button className="w-full sm:w-auto px-6 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm font-medium hover:bg-slate-50 transition-colors duration-200">
                Cancel
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors duration-200 flex items-center gap-2"
              >
                {loading ? (
                  <div className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
                ) : (
                  <Save size={16} />
                )}
                <span className="text-nowrap">
                  {loading ? "saving" : "Save Product"}
                </span>
              </button>
            </div>
          </div>
          <div className="space-y-6 order-2 lg:order-none">
            <PublishingPanel register={register} />
            <div className="bg-white border-t border-slate-200 p-4 gap-4 shadow-sm max-w-min flex lg:hidden">
              <button className="w-full sm:w-auto px-6 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm font-medium hover:bg-slate-50 transition-colors duration-200">
                Cancel
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors duration-200 flex items-center gap-2"
              >
                <Save size={16} />
                <span className="text-nowrap">Save Product</span>
              </button>
            </div>
          </div>
        </form>
        <div className="h-24 md:h-12" />
      </div>
    </main>
  );
}
