"use client";

import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import { ProductCard, type Product } from "@/components/shared/ProductCard";
import { formatNumber } from "@/utils/format-number";
import { Reveal } from "@/components/shared/Reveal";
import { type Category } from "@/services/nexushop/productServices";
import { useRouter } from "next/navigation";

const PRODUCTS_PER_PAGE = 8;

type SortOption = "featured" | "price-low" | "price-high" | "newest";

type FilterState = {
  selectedCategory: string;
  search: string;
  maxPrice: number | undefined;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  sort: SortOption;
};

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
  // Build the category list: "All" first, then each category once.

  // The slider goes up to the highest product price, rounded up
  // to the next 10,000 so the top of the range is a clean number.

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

      <div className="mt-8 space-y-5 rounded-2xl border border-slate-200/90 bg-slate-50 p-4 md:p-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              value={category.id}
              name="selectedCategory"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                setFilterState((prev) => ({
                  ...prev,
                  selectedCategory: category.id,
                }));
                filterChangeHandler(e);
              }}
              className={
                filterState.selectedCategory === category.id
                  ? "px-3.5 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold transition-colors"
                  : "px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:border-indigo-300 hover:text-indigo-600 transition-colors"
              }
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-end">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              aria-label="Search products"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all duration-200"
              placeholder="Search products..."
              type="search"
              name="search"
              value={filterState.search}
              onChange={(event) => {
                setFilterState((prev) => ({
                  ...prev,
                  search: event.target.value,
                }));
                filterChangeHandler(event);
              }}
            />
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="max-price"
            >
              Price: up to ₦{formatNumber(maxProductPrice)}
            </label>
            <input
              className="w-full accent-indigo-600"
              id="max-price"
              max={maxProductPrice}
              min={0}
              step={1000}
              name="maxPrice"
              type="range"
              value={filterState.maxPrice ?? 0}
              onChange={(event) => {
                setFilterState((prev) => ({
                  ...prev,
                  maxPrice: Number(event.target.value),
                }));
                filterChangeHandler(event);
              }}
            />
          </div>

          <div className="flex items-center gap-5 pb-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                checked={filterState.inStockOnly}
                className="h-4 w-4 accent-indigo-600"
                type="checkbox"
                name="inStockOnly"
                onChange={(event) => {
                  setFilterState((prev) => ({
                    ...prev,
                    inStockOnly: event.target.checked,
                  }));
                  filterChangeHandler(event);
                }}
              />
              In Stock Only
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                checked={filterState.onSaleOnly}
                className="h-4 w-4 accent-indigo-600"
                type="checkbox"
                name="onSaleOnly"
                onChange={(event) => {
                  setFilterState((prev) => ({
                    ...prev,
                    onSaleOnly: event.target.checked,
                  }));
                  filterChangeHandler(event);
                }}
              />
              On Sale
            </label>
          </div>

          <select
            aria-label="Sort products"
            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all duration-200"
            value={filterState.sort}
            name="sort"
            onChange={(event) => {
              setFilterState((prev) => ({
                ...prev,
                sort: event.target.value as SortOption,
              }));
              filterChangeHandler(event);
            }}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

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

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={(e) => filterChangeHandler(e, Number(currentPage) - 1)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={(e) => filterChangeHandler(e, pageNumber)}
                    className={
                      pageNumber === currentPage
                        ? "w-9 h-9 rounded-lg bg-indigo-600 text-white text-sm font-semibold transition-colors"
                        : "w-9 h-9 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                    }
                  >
                    {pageNumber}
                  </button>
                ),
              )}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={(e) => filterChangeHandler(e, Number(currentPage) + 1)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-14 text-center">
          <SearchX size={36} className="mx-auto text-slate-400" />
          <h2 className="mt-4 text-lg font-semibold text-slate-950">
            No matching products
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Try a different search or clear the filters to see everything.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}
