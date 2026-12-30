"use client";

import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import { ProductCard, type Product } from "@/components/shared/ProductCard";
import { formatNumber } from "@/utils/format-number";
import { getEffectivePrice } from "@/utils/effective-price";
import { Reveal } from "@/components/shared/Reveal";

const PRODUCTS_PER_PAGE = 8;

type SortOption = "featured" | "price-low" | "price-high" | "newest";

export function ShopClient({ products }: { products: Product[] }) {
  // Build the category list: "All" first, then each category once.
  const categories: string[] = ["All"];
  products.forEach((product) => {
    if (product.category && !categories.includes(product.category)) {
      categories.push(product.category);
    }
  });

  // The slider goes up to the highest product price, rounded up
  // to the next 10,000 so the top of the range is a clean number.
  let highestPrice = 0;
  products.forEach((product) => {
    const price = getEffectivePrice(product);
    if (price > highestPrice) {
      highestPrice = price;
    }
  });
  const maxProductPrice = Math.ceil(highestPrice / 10000) * 10000;

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [page, setPage] = useState(1);

  const priceLimit = maxPrice ?? maxProductPrice;

  // Start with every product, then apply one filter at a time.
  // If a filter is not set, it is skipped and the list moves on.
  let filteredProducts = products;

  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory,
    );
  }

  if (search.trim()) {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(search.trim().toLowerCase()),
    );
  }

  filteredProducts = filteredProducts.filter(
    (product) => getEffectivePrice(product) <= priceLimit,
  );

  if (inStockOnly) {
    filteredProducts = filteredProducts.filter(
      (product) => product.stock > 0,
    );
  }

  if (onSaleOnly) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.discounted_price &&
        Number(product.discounted_price) < Number(product.price),
    );
  }

  if (sort === "price-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => getEffectivePrice(a) - getEffectivePrice(b),
    );
  } else if (sort === "price-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => getEffectivePrice(b) - getEffectivePrice(a),
    );
  } else if (sort === "newest") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) =>
        new Date(b.created_at ?? 0).getTime() -
        new Date(a.created_at ?? 0).getTime(),
    );
  } else {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => Number(b.featured) - Number(a.featured),
    );
  }

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
  );
  const currentPage = Math.min(page, totalPages);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  const clearFilters = () => {
    setSelectedCategory("All");
    setSearch("");
    setMaxPrice(null);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSort("featured");
    setPage(1);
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
          <p className="text-sm md:text-base text-slate-600">
            Showing {visibleProducts.length} of {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>
      </Reveal>

      <div className="mt-8 space-y-5 rounded-2xl border border-slate-200/90 bg-slate-50 p-4 md:p-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setPage(1);
              }}
              className={
                selectedCategory === category
                  ? "px-3.5 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold transition-colors"
                  : "px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:border-indigo-300 hover:text-indigo-600 transition-colors"
              }
            >
              {category}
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
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="max-price"
            >
              Price: up to ₦
{formatNumber(priceLimit)}
            </label>
            <input
              className="w-full accent-indigo-600"
              id="max-price"
              max={maxProductPrice}
              min={0}
              step={1000}
              type="range"
              value={priceLimit}
              onChange={(event) => {
                setMaxPrice(Number(event.target.value));
                setPage(1);
              }}
            />
          </div>

          <div className="flex items-center gap-5 pb-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                checked={inStockOnly}
                className="h-4 w-4 accent-indigo-600"
                type="checkbox"
                onChange={(event) => {
                  setInStockOnly(event.target.checked);
                  setPage(1);
                }}
              />
              In Stock Only
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                checked={onSaleOnly}
                className="h-4 w-4 accent-indigo-600"
                type="checkbox"
                onChange={(event) => {
                  setOnSaleOnly(event.target.checked);
                  setPage(1);
                }}
              />
              On Sale
            </label>
          </div>

          <select
            aria-label="Sort products"
            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all duration-200"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortOption);
              setPage(1);
            }}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {visibleProducts.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {visibleProducts.map((product, index) => (
              <Reveal
                key={product.id}
                delay={(index % 4) * 100}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  isNew={
                    product.created_at
                      ? Date.now() -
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
                onClick={() => setPage(currentPage - 1)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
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
                onClick={() => setPage(currentPage + 1)}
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
