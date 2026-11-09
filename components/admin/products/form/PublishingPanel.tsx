import type { UseFormRegister } from "react-hook-form";
import type { ProductFormInput } from "@/lib/zod/product-schema";

type PublishingPanelProps = { register: UseFormRegister<ProductFormInput> };

export function PublishingPanel({ register }: PublishingPanelProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Publishing</h2>
      <div className="space-y-4">
        <label className="flex items-center justify-between cursor-pointer">
          <div><span className="block text-sm font-medium text-slate-900">Publish Product</span><span className="block text-xs text-slate-500">Make visible to customers</span></div>
          <div className="relative inline-block w-10 h-5 align-middle select-none">
            <input {...register("published")} className="peer sr-only" id="toggle1" type="checkbox" />
            <div className="block w-10 h-5 rounded-full bg-slate-200 border border-slate-200 transition-colors duration-200 ease-in-out peer-checked:bg-indigo-100 peer-checked:border-indigo-600" />
            <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-2 border-slate-200 transition-transform duration-200 ease-in-out peer-checked:translate-x-full peer-checked:border-indigo-600 peer-checked:bg-indigo-600" />
          </div>
        </label>
        <hr className="border-slate-200" />
        <label className="flex items-center justify-between cursor-pointer">
          <div><span className="block text-sm font-medium text-slate-900">Featured</span><span className="block text-xs text-slate-500">Show on homepage</span></div>
          <div className="relative inline-block w-10 h-5 align-middle select-none">
            <input {...register("featured")} className="peer sr-only" id="toggle2" type="checkbox" />
            <div className="block w-10 h-5 rounded-full bg-slate-200 border border-slate-200 transition-colors duration-200 ease-in-out peer-checked:bg-indigo-100 peer-checked:border-indigo-600" />
            <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-2 border-slate-200 transition-transform duration-200 ease-in-out peer-checked:translate-x-full peer-checked:border-indigo-600 peer-checked:bg-indigo-600" />
          </div>
        </label>
      </div>
    </section>
  );
}
