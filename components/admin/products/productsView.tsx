"use client";

import { FilterSection } from "./filterSection";
import { Suspense, useTransition } from "react";
import ProductsTable from "./productsTable";
import { PaginationButtons } from "./paginationButtons";
import { CategoriesTable } from "../categories/CategoriesTable";

type ProductViewProps = {
  totalPages: number;
  currentPage: number;
  filteredData: {
    name: string;
    price: number;
    stock: number;
    featured: boolean;
    category: string;
    id: string;
    image: string;
    discount_price: number;
    published: boolean;
    description: string;
    created_at: string;
  }[];
  page: string;
  categories: {
    id: string;
    name: string;
    description?: string | null;
    img_url: string;
    total_categories?: string;
    category_total?: number | string;
  }[] | undefined;
};
export function ProductsView({
  totalPages,
  currentPage,
  filteredData,
  page,
  categories,
}: ProductViewProps) {
  const [isPending, startTransition] = useTransition();

  const itemsLength = filteredData
    ? filteredData.length
    : categories
      ? categories.length
      : 0;

  return (
    <div>
      {page === "products" ? (
        <FilterSection page={page} startTransition={startTransition} />
      ) : (
        ""
      )}

      <section
        className={`${page === "products" && "bg-white border rounded-lg border-[#6F778E]/20"}`}
      >
        <div className="overflow-x-auto text-left">
          <Suspense fallback={<div>fetching products</div>}>
            {page === "categories" ? (
              <CategoriesTable isPending={isPending} categories={categories} />
            ) : (
              <ProductsTable
                page={page}
                filteredData={filteredData}
                isPending={isPending}
              />
            )}
          </Suspense>
        </div>
        <PaginationButtons
          page={page}
          itemsLength={itemsLength}
          totalPages={totalPages}
          currentPage={currentPage}
          startTransition={startTransition}
        />
      </section>
    </div>
  );
}
