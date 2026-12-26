"use client";

import Image from "next/image";
import { DisplayModal } from "@/components/shared/DisplayModal";
import { useState } from "react";
import { DeleteButton } from "../products/deleteButton";
import Link from "next/link";
import { Pencil } from "lucide-react";
import ProductTableSkeleton from "../products/productLoadingSkeleton";

type CategoryItem = {
  id: string;
  name: string;
  description?: string | null;
  img_url: string;
  total_categories?: string;
  category_total?: number | string;
};

type CategoriesTableProp = {
  categories: CategoryItem[] | undefined;
  isPending: boolean;
};

export function CategoriesTable({ categories, isPending }: CategoriesTableProp) {
  const [statusMessage, setStatusMessage] = useState<string | undefined | null>(
    null,
  );

  return (
    <>
      {statusMessage && (
        <DisplayModal message={statusMessage} setStatus={setStatusMessage} />
      )}

      {isPending ? (
        <ProductTableSkeleton />
      ) : !categories || categories.length === 0 ? (
        <div className="bg-white px-6 py-10 text-center text-sm text-[#6F778E]">
          No categories found.
        </div>
      ) : (
        <table className="w-full text-sm bg-white min-w-120">
          <thead>
            <tr className="text-left text-[#6F778E]/80 text-sm bg-[#6F778E]/5 uppercase border-b border-[#6F778E]/20">
              <th className="px-6 py-2">Image</th>
              <th className="px-6 py-2">Category Name</th>
              <th className="px-6 py-2 text-center">Products</th>
              <th className="pr-6 py-2 text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr
                key={category.id}
                className="group border-b border-[#6F778E]/20"
              >
                <td className="px-6 py-3">
                  <Image
                    src={category.img_url}
                    alt={category.name}
                    width={48}
                    height={48}
                    unoptimized
                    className="h-12 w-12 rounded-md object-cover border border-[#6F778E]/20 bg-slate-100"
                  />
                </td>
                <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                  <div>
                    <p className="font-medium text-slate-900">{category.name}</p>
                    {category.description && (
                      <p className="text-xs text-[#6F778E] line-clamp-1 max-w-xs mt-0.5">
                        {category.description}
                      </p>
                    )}
                  </div>
                </td>
                <td className="text-center px-6 py-4">
                  <span className="py-1 text-[#6F778E]/90 px-5 rounded-full bg-[#6F778E]/20 font-semibold">
                    {category.category_total ?? 0}
                  </span>
                </td>
                <td className="px-6 py-4 text-end">
                  <div className="flex items-center justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                    <Link href={`/admin/categories/${category.id}/edit`}>
                      <button
                        className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-md transition-colors"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined text-lg">
                          <Pencil size={17} />
                        </span>
                      </button>
                    </Link>
                    <DeleteButton
                      page="category"
                      setStatusMessage={setStatusMessage}
                      category={category.id}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
