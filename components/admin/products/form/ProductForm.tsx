"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  productEditSchema,
  productAddSchema,
  type ProductFormInput,
  type ProductInput,
} from "@/lib/zod/product-schema";
import { Save } from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";
import { addProduct, updateProduct } from "@/lib/product-actions";
import { getAllCategories } from "@/lib/category-actions";
import { DisplayModal } from "@/components/shared/DisplayModal";
import { BasicInformation } from "@/components/admin/products/form/BasicInformation";
import { ProductMedia } from "@/components/admin/products/form/ProductMedia";
import { PricingInventory } from "@/components/admin/products/form/PricingInventory";
import { PublishingPanel } from "@/components/admin/products/form/PublishingPanel";
import { getStoragePath } from "@/utils/getStoragePath";
import { removeImage, uploadImage } from "@/utils/uploadImage";

type Status = string | null | undefined;

interface ProductFormProp {
  mode: "add" | "edit";
  product?: {
    name: string;
    description: string;
    category: string;
    price: number;
    image: string;
    stock: number;
    published: boolean;
    featured: boolean;
    discountedPrice?: number | undefined;
  };
  id?: string;
}

export function ProductForm({ mode, product, id }: ProductFormProp) {
  const [loading, setLoading] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(() =>
    product ? product.image : null,
  );
  const [status, setStatus] = useState<Status>(null);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);

  const fetchCategories = async () => {
    const res = await getAllCategories();

    if (res.error) {
      setCategoriesError(res.error.message || "Failed to load categories.");
      setCategories([]);
    } else {
      setCategoriesError(null);
      setCategories(res.data ?? []);
    }
    setCategoriesLoading(false);
  };

  const handleRetryCategories = () => {
    setCategoriesLoading(true);
    setCategoriesError(null);
    void fetchCategories();
  };

  useEffect(() => {
    let active = true;

    getAllCategories().then((res) => {
      if (!active) return;

      if (res.error) {
        setCategoriesError(res.error.message || "Failed to load categories.");
        setCategories([]);
      } else {
        setCategoriesError(null);
        setCategories(res.data ?? []);
      }
      setCategoriesLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductInput>({
    resolver: zodResolver(
      mode === "edit" ? productEditSchema : productAddSchema,
    ),
    defaultValues: product
      ? {
          name: product.name,
          description: product.description,
          category: product.category,
          price: product.price,
          stock: product.stock,
          published: product.published,
          featured: product.featured,
          discountedPrice: product.discountedPrice,
          image: undefined,
        }
      : {},
  });
console.log(product?.category)
  const onFileUploadChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const convertedFile = URL.createObjectURL(selectedFile);
    setUploadedFile(convertedFile);
  };

  const onSubmit = async (data: ProductInput) => {
    let imageUrl = product?.image;
    let fileName;
    const productData = data;
    if (data.image?.length) {
      const file = data.image[0];

      fileName = `${crypto.randomUUID()}-${file.name}`;

      setLoading(true);

      const res = await uploadImage(file, fileName);

      if (!res?.success) {
        console.log("Error uploading image:", res?.error);
        setStatus("Error uploading image.");
        setLoading(false);
        return;
      }

      imageUrl = res.publicUrl;
    }

    setLoading(true);

    const { category, ...restProductData } = productData;

    const { error: addError } =
      mode === "add"
        ? await addProduct(
            { ...restProductData, category_id: category },
            imageUrl,
          )
        : { error: undefined };

    const { error: editError } =
      mode === "edit"
        ? await updateProduct({ ...productData, image: String(imageUrl) }, id)
        : { error: undefined };

    if (addError && mode === "add") {
      console.error("Error adding product:", addError);
      if (fileName) {
        await removeImage([String(fileName)], "products");
      }
      setLoading(false);
      setStatus("Error adding product.");
      return;
    } else if (!addError && mode === "add") {
      setStatus("Product added successfully!");
      setLoading(false);
      return;
    }

    if (editError && mode === "edit") {
      console.error("Error adding product:", addError);
      if (fileName) {
        await removeImage([String(fileName)], "products");
      }

      setStatus("Error updating product.");
      setLoading(false);
      return;
    } else if (!editError && mode === "edit") {
      // Database update succeeded. Now delete the old image.
      const oldImagePath = getStoragePath(String(product?.image));

      try {
        await removeImage([oldImagePath], "products");
      } catch (err) {
        console.error("Error deleting old image:", err);
        setLoading(false);
      }

      setLoading(false);
      setStatus("Product updated successfully!");
      return;
    }
    return;
  };

  const imageRegister = register("image");

  return (
    <main className="bg-slate-50 pb-8 pt-25 px-5 sm:ml-52.5 sm:pl-10 space-y-5 h-screen min-h-fit">
      {status && <DisplayModal message={status} setStatus={setStatus} />}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-16 relative">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 space-y-6 order-1 lg:order-none">
            <BasicInformation
              errors={errors}
              register={register}
              categories={categories}
              categoriesLoading={categoriesLoading}
              categoriesError={categoriesError}
              onRetryCategories={handleRetryCategories}
            />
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
                  {loading && mode === "add"
                    ? "saving"
                    : loading && mode === "edit"
                      ? "updating"
                      : mode === "add"
                        ? "Save"
                        : "Update"}{" "}
                  Product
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
                {loading ? (
                  <div className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
                ) : (
                  <Save size={16} />
                )}
                <span className="text-nowrap">
                  {loading && mode === "add"
                    ? "Saving "
                    : loading && mode === "edit"
                      ? "Updating "
                      : mode === "add"
                        ? "Save "
                        : "Update "}
                  Product
                </span>
              </button>
            </div>
          </div>
        </form>
        <div className="h-24 md:h-12" />
      </div>
    </main>
  );
}
