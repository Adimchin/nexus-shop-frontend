"use client";

import { useState } from "react";
import { ProductCard, type Product } from "@/components/shared/ProductCard";
import { Reveal } from "@/components/shared/Reveal";
import { type Category } from "@/services/nexushop/productServices";
import { useRouter } from "next/navigation";
import {
  ShopFilters,
  type FilterState,
} from "@/components/main/shop-page/ShopFilters";
import { ShopPagination } from "@/components/main/shop-page/ShopPagination";
import { ShopEmptyState } from "@/components/main/shop-page/ShopEmptyState";

const PRODUCTS_PER_PAGE = 8;

export function ShopClient({
  products,
  categories,
  count,
  page,
  maxProductPrice,
}: {
  products: Product[];
  categories: Category[];
  count: number;
  page?: string;
  maxProductPrice: number;
}) {

  const [filterState, setFilterState] = useState<FilterState>({
    selectedCategory: "All",
    search: "",
    maxPrice: undefined,
    inStockOnly: false,
    onSaleOnly: false,
    sort: "featured",
  });

  const router = useRouter();

  const totalPages = Math.ceil(count / PRODUCTS_PER_PAGE);

  const currentPage = page ?? 1;

  const clearFilters = () => {
    setFilterState({
      selectedCategory: "All",
      search: "",
      maxPrice: undefined,
      inStockOnly: false,
      onSaleOnly: false,
      sort: "featured",
    });
    const newFilterState = {
      selectedCategory: "All",
      search: "",
      maxPrice: undefined,
      inStockOnly: false,
      onSaleOnly: false,
      sort: "featured",
    };
    router.push(
      `/shop?page=${1}&category=${newFilterState.selectedCategory ?? "All"}&sort=${newFilterState.sort ?? "newest-first"}&search=${newFilterState.search ?? ""}&onSale=${newFilterState.onSaleOnly ?? false}&inStock=${newFilterState.inStockOnly ?? false}&maxPrice=${newFilterState.maxPrice}`,
    );
  };

  const filterChangeHandler = (
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      | React.MouseEvent<HTMLButtonElement>,
    pageNumber?: number,
  ) => {

    const target = e.currentTarget;
    const newFilterState = {
      ...filterState,
      [target.name]: target.type === "checkbox" ? target.checked : target.value,
    };

    console.log("New filter state:", newFilterState);

    router.push(
      `/shop?page=${pageNumber ?? 1}&category=${newFilterState.selectedCategory ?? "All"}&sort=${newFilterState.sort ?? "newest-first"}&search=${newFilterState.search ?? ""}&onSale=${newFilterState.onSaleOnly ?? false}&inStock=${newFilterState.inStockOnly ?? false}&maxPrice=${newFilterState.maxPrice}`,
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
      <Reveal>
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
            NexusShop Store
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-950">
            Shop
          </h1>
          {totalPages > 0 && (
            <p className="text-sm md:text-base text-slate-600">
              Showing page {currentPage} of {Math.ceil(totalPages)}
            </p>
          )}
        </div>
      </Reveal>

      <ShopFilters
        categories={categories}
        filterState={filterState}
        setFilterState={setFilterState}
        maxProductPrice={maxProductPrice}
        filterChangeHandler={filterChangeHandler}
      />

      {products.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {products.map((product, index) => (
              <Reveal
                key={product.id}
                delay={(index % 4) * 100}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  isNew={
                    product.created_at
                      ? new Date().getTime() -
                          new Date(product.created_at).getTime() <=
                        30 * 24 * 60 * 60 * 1000
                      : false
                  }
                />
              </Reveal>
            ))}
          </div>

          <ShopPagination
            currentPage={Number(currentPage)}
            totalPages={totalPages}
            onPageChange={filterChangeHandler}
          />
        </>
      ) : (
        <ShopEmptyState onClearFilters={clearFilters} />
      )}
    </section>
  );
}
