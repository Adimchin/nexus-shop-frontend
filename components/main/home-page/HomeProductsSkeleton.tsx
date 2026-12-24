export function HomeProductsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={`home-product-skeleton-${index}`}
          aria-hidden="true"
          className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col animate-pulse"
        >
          <div className="bg-slate-200 aspect-[4/3]" />
          <div className="p-4 md:p-5 flex flex-col flex-1 justify-between gap-4">
            <div>
              <div className="h-3 w-16 rounded bg-slate-200" />
              <div className="h-5 w-3/4 rounded bg-slate-200 mt-2" />
              <div className="h-6 w-24 rounded bg-slate-200 mt-3" />
            </div>
            <div className="h-10 w-full rounded-xl bg-slate-200" />
          </div>
        </div>
      ))}
    </>
  );
}
