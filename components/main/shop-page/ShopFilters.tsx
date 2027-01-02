import { Search } from "lucide-react";
import { formatNumber } from "@/utils/format-number";
import { type Category } from "@/services/nexushop/productServices";

export type SortOption = "featured" | "price-low" | "price-high" | "newest";

export type FilterState = {
  selectedCategory: string;
  search: string;
  maxPrice: number | undefined;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  sort: SortOption;
};

interface ShopFiltersProps {
  categories: Category[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  maxProductPrice: number;
  filterChangeHandler: (
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      | React.MouseEvent<HTMLButtonElement>,
    pageNumber?: number,
  ) => void;
}

export function ShopFilters({
  categories,
  filterState,
  setFilterState,
  maxProductPrice,
  filterChangeHandler,
}: ShopFiltersProps) {
  return (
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
            value={filterState.maxPrice ?? maxProductPrice}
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
          <option value="all">None</option>
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
}
