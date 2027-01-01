import { SearchX } from "lucide-react";

export function ShopEmptyState({
  onClearFilters,
}: {
  onClearFilters: () => void;
}) {
  return (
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
        onClick={onClearFilters}
        className="mt-5 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors"
      >
        Clear all filters
      </button>
    </div>
  );
}
