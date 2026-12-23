import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ProductFormInput } from "@/lib/zod/product-schema";

type BasicInformationProps = {
  register: UseFormRegister<ProductFormInput>;
  errors: FieldErrors<ProductFormInput>;
  categories: { id: string; name: string }[];
  categoriesLoading: boolean;
  categoriesError: string | null;
  onRetryCategories: () => void;
};

export function BasicInformation({
  register,
  errors,
  categories,
  categoriesLoading,
  categoriesError,
  onRetryCategories,
}: BasicInformationProps) {
  const isCategoryDisabled =
    categoriesLoading || Boolean(categoriesError) || categories.length === 0;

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
          <select
            {...register("category")}
            disabled={isCategoryDisabled}
            aria-describedby={errors.category ? "category-error" : undefined}
            aria-invalid={Boolean(errors.category)}
            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all disabled:bg-slate-100 disabled:text-slate-500"
          >
            {categoriesLoading ? (
              <option value="">Loading categories...</option>
            ) : categoriesError ? (
              <option value="">Failed to load categories</option>
            ) : categories.length === 0 ? (
              <option value="">No categories available</option>
            ) : (
              <>
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </>
            )}
          </select>
          {categoriesError && (
            <div className="mt-1 flex items-center gap-2 text-sm text-red-500">
              <span>{categoriesError}</span>
              <button
                type="button"
                onClick={onRetryCategories}
                className="font-medium text-indigo-600 hover:underline"
              >
                Retry
              </button>
            </div>
          )}
          {!categoriesLoading && !categoriesError && categories.length === 0 && (
            <p className="mt-1 text-sm text-slate-500">
              No categories found. Create a category before adding a product.
            </p>
          )}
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
