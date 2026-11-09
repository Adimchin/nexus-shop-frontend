import Image from "next/image";
import type { ChangeEvent } from "react";
import type { FieldErrors, UseFormRegisterReturn } from "react-hook-form";
import type { ProductFormInput } from "@/lib/zod/product-schema";

type ProductMediaProps = {
  imageRegister: UseFormRegisterReturn<"image">;
  errors: FieldErrors<ProductFormInput>;
  uploadedFile: string | null;
  onFileUploadChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export function ProductMedia({ imageRegister, errors, uploadedFile, onFileUploadChange }: ProductMediaProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Media</h2>
      <label className="border-2 border-dashed border-slate-200 rounded-lg p-6 md:p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-all duration-200 cursor-pointer mb-4" id="dropzone">
        <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">cloud_upload</span>
        <p className="text-sm font-medium text-slate-900 text-center">Select image to upload</p>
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
            <Image alt="product image" className="w-full" data-alt="Close-up of adjustable armrest mechanism" height={200} src={uploadedFile} unoptimized width={200} />
          </div>
        )}
      </div>
      {errors.image && <p id="image-error" role="alert" className="mt-1 text-sm text-red-500">{errors.image.message}</p>}
    </section>
  );
}
