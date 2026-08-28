import { Check, X, Pencil, Trash } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { PaginationButtons } from "./paginationButtons";

export default async function ProductsTable({
  params,
}: {
  params: { page?: string; categories?: string; sort?: string;search?: string };
}) {
  console.log("params", params.categories);
  const productPerPage = 5;

  const currentPage = params.page ? Number(params.page) : 1;

  const start = (currentPage - 1) * productPerPage;

  const end = start + productPerPage - 1;

  const filterQuery = supabase
    .from("products")
    .select("*", { count: "exact", head: false });

  if (params.categories !== "All" && params.categories !== undefined) {
    filterQuery.eq("category", params.categories);
  }

  if (params.sort === "newest-first") {
    filterQuery.order("created_at", { ascending: false });
  }

  if (params.sort === "oldest-first") {
    filterQuery.order("created_at", { ascending: true });
  }

  if (params.search && params.search.trim() !== "") {
    filterQuery.ilike("name", `%${params.search}%`);
  }
  
  const {
    data: filteredData,
    error: filteredDataError,
    count,
  } = await filterQuery.range(start, end);
  if (filteredDataError) {
    throw new Error(filteredDataError.message);
  }
  const totalProducts = count ?? 0;

  const totalPages = Math.ceil(totalProducts / productPerPage);
  return filteredData.length < 1 ? (
    "No products available"
  ) : (
    <>
      <table className="text-sm text-left text-gray-500 w-full min-w-[900px] whitespace-nowrap custom-scrollbar">
        <thead className="text-xs text-gray-700 uppercase bg-[#6F778E]/10">
          <tr>
            <th className="px-6 py-3">Image</th>
            <th className="px-6 pr-6">Product Name</th>
            <th className="px-6 pr-6">Category</th>
            <th className="px-6 pr-6">Price</th>
            <th className="px-6 pr-6">Stock</th>
            <th className="px-6 pr-6">featured</th>
            <th className="px-6 py-4">Date Added</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((product) => (
            <tr
              key={product.id}
              className="bg-white border-b border-[#6F778E]/20  border-group hover:bg-[#6F778E]/10 transition-colors"
            >
              <td className="px-6 py-4 w-[1000px]">
                <div className="w-15 h-15 rounded-md overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    data-alt="A sleek, minimalist wireless over-ear headphone in matte white, photographed on a clean light gray background with soft studio lighting, high-end e-commerce style."
                    src={product.img_url}
                  />
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="font-label-md text-label-md text-on-surface font-semibold group-hover:text-primary transition-colors">
                  {product.name}
                </div>
                <div className="font-mono-label text-mono-label text-on-surface-variant mt-0.5">
                  SKU: {product.id}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-surface-container text-on-surface-variant font-mono-label text-mono-label border border-outline-variant/50">
                  {product.category}
                </span>
              </td>
              <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                ${product.price}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${product.stock > 10 ? "bg-emerald-500" : "bg-red-500"}`}
                  ></div>
                  <span className="font-body-md text-body-md text-on-surface">
                    {product.stock}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="material-symbols-outlined text-amber-400 [font-variation-settings:'FILL'_1] text-xl">
                  {product.featured ? <Check size={15} /> : <X size={15} />}
                </span>
              </td>
              <td className="px-6 py-4 font-mono-label text-mono-label text-on-surface-variant">
                {new Date(product.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                  <button
                    className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-md transition-colors"
                    title="Edit"
                  >
                    <span className="material-symbols-outlined text-lg">
                      <Pencil size={17} />
                    </span>
                  </button>
                  <button
                    className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container/50 rounded-md transition-colors"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined text-lg">
                      <Trash size={17} />
                    </span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <PaginationButtons totalPages={totalPages} currentPage={currentPage} />
    </>
  );
}
