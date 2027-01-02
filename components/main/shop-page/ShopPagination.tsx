interface ShopPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (
    e: React.MouseEvent<HTMLButtonElement>,
    pageNumber: number,
  ) => void;
}

export function ShopPagination({
  currentPage,
  totalPages,
  onPageChange,
}: ShopPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={(e) => onPageChange(e, Number(currentPage) - 1)}
        className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={(e) => onPageChange(e, pageNumber)}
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
        onClick={(e) => onPageChange(e, Number(currentPage) + 1)}
        className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
