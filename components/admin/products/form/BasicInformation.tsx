import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ProductFormInput } from "@/lib/zod/product-schema";

type BasicInformationProps = {
  register: UseFormRegister<ProductFormInput>;
  errors: FieldErrors<ProductFormInput>;
};

export function BasicInformation({ register, errors }: BasicInformationProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Basic Information</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Product Name</label>
          <input
            {...register("name")}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
            placeholder="e.g., Ergonomic Office Chair"
            type="text"
          />
          {errors.name?.message && <p id="name-error" role="alert" className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>
         <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Category</label>
          <input
            {...register("category")}
            aria-describedby={errors.category ? "category-error" : undefined}
            aria-invalid={Boolean(errors.category)}
            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
            placeholder="e.g., Electronics, furniture"
            type="text"
          />
          {errors.category?.message && <p id="category-error" role="alert" className="mt-1 text-sm text-red-500">{errors.category.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Description</label>
          <textarea
            {...register("description")}
            aria-describedby={errors.description ? "description-error" : undefined}
            aria-invalid={Boolean(errors.description)}
            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all resize-y"
            placeholder="Detailed product description..."
            rows={4}
          />
          {errors.description?.message && <p id="description-error" role="alert" className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
        </div>
      </div>
    </section>
  );
}
