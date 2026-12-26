import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getCategoriesService } from "@/services/nexushop/productServices";
import { Reveal } from "@/components/shared/Reveal";

type StorefrontCategory = {
  id: string;
  name: string;
  description?: string | null;
  img_url: string;
  category_total?: number | string;
};

export async function Categories() {
  const res = await getCategoriesService(0, 7);

  if ("error" in res) {
    return (
      <div className="col-span-2 lg:col-span-12 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center text-sm text-slate-600">
        Unable to load categories right now. Please try again shortly.
      </div>
    );
  }

  const categoriesData: StorefrontCategory[] = (res.data ?? []).slice(0, 6);

  if (categoriesData.length === 0) {
    return (
      <div className="col-span-2 lg:col-span-12 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center text-sm text-slate-600">
        No categories available yet.
      </div>
    );
  }

  return (
    <>
      {categoriesData.map((category, index) => {
        const productCount = Number(category.category_total ?? 0);
        const countLabel = `${productCount} ${productCount === 1 ? "Product" : "Products"}`;

        return index < 2 ? (
          <Reveal
            key={category.id}
            className="col-span-2 lg:col-span-6"
            delay={index * 100}
          >
          <Link
            href={`/categories/${category.id}`}
            className="group h-full bg-slate-50 border border-slate-200/90 rounded-2xl p-5 md:p-6 flex items-center justify-between gap-5 hover:border-slate-300 hover:bg-white hover:shadow-md transition-all duration-200"
          >
            <div className="space-y-2 min-w-0">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                {countLabel}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                {category.name}
              </h3>
              {category.description && (
                <p className="text-sm text-slate-600 line-clamp-2">
                  {category.description}
                </p>
              )}
              <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Shop this department
                <ArrowUpRight size={14} />
              </span>
            </div>
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl bg-white border border-slate-200/80 overflow-hidden shrink-0">
              <img
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={category.img_url}
              />
            </div>
          </Link>
          </Reveal>
        ) : (
          <Reveal
            key={category.id}
            className="col-span-1 lg:col-span-3"
            delay={index * 100}
          >
          <Link
            href={`/categories/${category.id}`}
            className="group h-full bg-white border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-md transition-all duration-200"
          >
            <div className="w-full aspect-[4/3] rounded-xl bg-slate-100 overflow-hidden mb-3.5">
              <img
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={category.img_url}
              />
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm md:text-base font-semibold text-slate-950 group-hover:text-indigo-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{countLabel}</p>
              </div>
              <ArrowUpRight
                size={16}
                className="text-slate-400 group-hover:text-indigo-600 shrink-0 mt-0.5 transition-colors"
              />
            </div>
          </Link>
          </Reveal>
        );
      })}
    </>
  );
}
