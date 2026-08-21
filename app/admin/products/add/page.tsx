"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "@/lib/zod/product-schema";
import { Save } from "lucide-react";
import { useState } from "react";
import { file } from "zod";
import Image from "next/image";

type File = {
  name: string;
  size: number;
  type: string;
  lastModified: number;
};

export default function AddProductsPage() {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  const onFileUploadChange = (e: any) => {
    const convertedFile = URL.createObjectURL(e.target.files[0]);
    if (!convertedFile) return;
    setUploadedFile(convertedFile);
  };

  const onSubmit = (data: any) => {
    console.log(data);
  };

  const imageRegister = register("image");

  return (
    <>
      <main className="bg-slate-50 pb-8 pt-25 px-5 sm:ml-52.5 sm:pl-10 space-y-5 h-screen min-h-fit">
        {/* Main Form Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-16 relative">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left Column (Main details) */}
            <div className="lg:col-span-2 space-y-6 order-1 lg:order-none">
              {/* Basic Info Card */}

              <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Basic Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Product Name
                    </label>
                    <input
                      {...register("name")}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                      placeholder="e.g., Ergonomic Office Chair"
                      type="text"
                    />
                    {errors.name?.message && (
                      <p
                        id="name-error"
                        role="alert"
                        className="mt-1 text-sm text-red-500"
                      >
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
                      placeholder="Detailed product description..."
                      rows={4}
                    ></textarea>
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
              {/* Images Card */}
              <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Media
                </h2>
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
                  <p className="text-sm text-slate-500 mt-1">
                    PNG, JPG up to 2MB
                  </p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    {...imageRegister}
                    className="hidden"
                    onChange={(e) => {
                      imageRegister.onChange(e);
                      onFileUploadChange(e);
                    }}
                  />
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                  {/* Image */}
                  {uploadedFile && (
                    <div className="relative group w-50 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                      <img
                        alt="product image"
                        className="w-full"
                        data-alt="Close-up of adjustable armrest mechanism"
                        src={uploadedFile}
                      />
                    </div>
                  )}
                </div>
                {errors.image && (
                  <p
                    id="image-error"
                    role="alert"
                    className="mt-1 text-sm text-red-500"
                  >
                   {errors.image.message}
                  </p>
                )}
              </section>
              {/* Pricing & Inventory */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-semibold text-slate-900 mb-4">
                    Pricing
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Regular Price
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-slate-500 text-sm">$</span>
                        </div>
                        <input
                          {...register("regularPrice")}
                          aria-describedby={
                            errors.regularPrice
                              ? "regular-price-error"
                              : undefined
                          }
                          aria-invalid={Boolean(errors.regularPrice)}
                          className="w-full bg-white border border-slate-200 rounded-lg pl-8 p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                          placeholder="0.00"
                          type="number"
                        />
                      </div>
                      {errors.regularPrice?.message && (
                        <p
                          id="regular-price-error"
                          role="alert"
                          className="mt-1 text-sm text-red-500"
                        >
                          {errors.regularPrice.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Discounted Price
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-slate-500 text-sm">$</span>
                        </div>
                        <input
                          {...register("discountedPrice")}
                          aria-describedby={
                            errors.discountedPrice
                              ? "discounted-price-error"
                              : undefined
                          }
                          aria-invalid={Boolean(errors.discountedPrice)}
                          className="w-full bg-white border border-slate-200 rounded-lg pl-8 p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                          placeholder="0.00"
                          type="text"
                        />
                      </div>
                      {errors.discountedPrice?.message && (
                        <p
                          id="discounted-price-error"
                          role="alert"
                          className="mt-1 text-sm text-red-500"
                        >
                          {errors.discountedPrice.message}
                        </p>
                      )}
                    </div>
                  </div>
                </section>
                <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-semibold text-slate-900 mb-4">
                    Inventory
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Available Stock
                      </label>
                      <input
                        {...register("stock")}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                        placeholder="0"
                        type="number"
                      />
                      {errors.stock && (
                        <p
                          id="name-error"
                          role="alert"
                          className="mt-1 text-sm text-red-500"
                        >
                          {errors.stock.message}
                        </p>
                      )}
                    </div>
                  </div>
                </section>
               
              </div>
               {/*  Bottom Bar */}
                <div className="bg-white border-t border-slate-200 p-4 gap-4 shadow-sm max-w-min hidden lg:flex">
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
            {/* Right Column (Sidebar details) */}
            <div className="space-y-6 order-2 lg:order-none">
              {/* Publishing */}
              <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Publishing
                </h2>
                <div className="space-y-4">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="block text-sm font-medium text-slate-900">
                        Publish Product
                      </span>
                      <span className="block text-xs text-slate-500">
                        Make visible to customers
                      </span>
                    </div>
                    <div className="relative inline-block w-10 h-5 align-middle select-none">
                      <input
                        {...register("isPublished")}
                        className="peer sr-only"
                        id="toggle1"
                        type="checkbox"
                      />
                      <div className="block w-10 h-5 rounded-full bg-slate-200 border border-slate-200 transition-colors duration-200 ease-in-out peer-checked:bg-indigo-100 peer-checked:border-indigo-600"></div>
                      <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-2 border-slate-200 transition-transform duration-200 ease-in-out peer-checked:translate-x-full peer-checked:border-indigo-600 peer-checked:bg-indigo-600"></div>
                    </div>
                  </label>
                  <hr className="border-slate-200" />
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="block text-sm font-medium text-slate-900">
                        Featured
                      </span>
                      <span className="block text-xs text-slate-500">
                        Show on homepage
                      </span>
                    </div>
                    <div className="relative inline-block w-10 h-5 align-middle select-none">
                      <input
                        {...register("isFeatured")}
                        className="peer sr-only"
                        id="toggle2"
                        type="checkbox"
                      />
                      <div className="block w-10 h-5 rounded-full bg-slate-200 border border-slate-200 transition-colors duration-200 ease-in-out peer-checked:bg-indigo-100 peer-checked:border-indigo-600"></div>
                      <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-2 border-slate-200 transition-transform duration-200 ease-in-out peer-checked:translate-x-full peer-checked:border-indigo-600 peer-checked:bg-indigo-600"></div>
                    </div>
                  </label>
                </div>
              </section>
               {/*  Bottom Bar */}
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

          {/* Bottom spacing */}
          <div className="h-24 md:h-12"></div>
        </div>
      </main>
    </>
  );
}
