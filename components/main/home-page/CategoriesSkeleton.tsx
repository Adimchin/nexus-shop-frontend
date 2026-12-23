export function CategoriesSkeleton() {
  return (
    <>
      {Array.from({ length: 2 }).map((_, index) => (
        <div
          key={`featured-skeleton-${index}`}
          aria-hidden="true"
          className="col-span-2 lg:col-span-6 bg-slate-50 border border-slate-200/90 rounded-2xl p-5 md:p-6 flex items-center justify-between gap-5 animate-pulse"
        >
          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="h-3 w-20 rounded bg-slate-200" />
            <div className="h-6 w-44 rounded bg-slate-200" />
            <div className="h-4 w-56 max-w-full rounded bg-slate-200" />
            <div className="h-3.5 w-28 rounded bg-slate-200 pt-1" />
          </div>
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl bg-slate-200 shrink-0" />
        </div>
      ))}

      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={`category-skeleton-${index}`}
          aria-hidden="true"
          className="col-span-1 lg:col-span-3 bg-white border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between animate-pulse"
        >
          <div className="w-full aspect-[4/3] rounded-xl bg-slate-200 mb-3.5" />
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1.5 flex-1">
              <div className="h-4 w-28 rounded bg-slate-200" />
              <div className="h-3 w-16 rounded bg-slate-200" />
            </div>
            <div className="w-4 h-4 rounded bg-slate-200 shrink-0 mt-0.5" />
          </div>
        </div>
      ))}
    </>
  );
}
