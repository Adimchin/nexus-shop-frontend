import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ProductFormInput } from "@/lib/zod/product-schema";

type PricingInventoryProps = {
  register: UseFormRegister<ProductFormInput>;
  errors: FieldErrors<ProductFormInput>;
};

export function PricingInventory({ register, errors }: PricingInventoryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Pricing</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Regular Price</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"><span className="text-slate-500 text-sm">$</span></div>
              <input {...register("price")} aria-describedby={errors.price ? "regular-price-error" : undefined} aria-invalid={Boolean(errors.price)} className="w-full bg-white border border-slate-200 rounded-lg pl-8 p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all" placeholder="0.00" type="number" />
            </div>
            {errors.price?.message && <p id="regular-price-error" role="alert" className="mt-1 text-sm text-red-500">{errors.price.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Discounted Price</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"><span className="text-slate-500 text-sm">$</span></div>
              <input {...register("discountedPrice")} aria-describedby={errors.discountedPrice ? "discounted-price-error" : undefined} aria-invalid={Boolean(errors.discountedPrice)} className="w-full bg-white border border-slate-200 rounded-lg pl-8 p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all" placeholder="0.00" type="text" />
            </div>
            {errors.discountedPrice?.message && <p id="discounted-price-error" role="alert" className="mt-1 text-sm text-red-500">{errors.discountedPrice.message}</p>}
          </div>
        </div>
      </section>
      <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Inventory</h2>
        <div className="space-y-4"><div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Available Stock</label>
          <input {...register("stock")} className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all" placeholder="0" type="number" />
          {errors.stock && <p id="name-error" role="alert" className="mt-1 text-sm text-red-500">{errors.stock.message}</p>}
        </div></div>
      </section>
    </div>
  );
}
