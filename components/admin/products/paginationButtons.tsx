"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { TransitionStartFunction } from "react";

export function PaginationButtons({
  totalPages,
  currentPage,
  startTransition,
  itemsLength,
  page,
}: {
  totalPages: number;
  currentPage: number;
  startTransition: TransitionStartFunction;
  itemsLength: number;
  page: string
}) {
  const router = useRouter();
  const [startpage, setStartPage] = useState(1);
  const basePath = page === 'products' ? `/admin/products` : page === "dashboard" ? `/admin/dashboard` : `/admin/categories`

  return (
    itemsLength <= 0 ? null :
    (<div className="py-7 px-4 text-sm flex items-center justify-between text-on-surface-variant ">
      <p>
        Showing Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        {startpage > 1 && (
          <button
            className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30"
            onClick={() => {
              if (startpage <= 0) return;
              setStartPage((prev) => prev - 3);
            }}
          >
            <ChevronLeft size={15} />
          </button>
        )}
        <div className="flex items-center gap-4 text-sm">
          {Array.from(
            { length: Math.min(3, totalPages - startpage + 1) },
            (_, i) => startpage + i,
          ).map((numb: number) => (
           
              <button
              key={numb}
                className="cursor-pointer"
                onClick={() => {
                  startTransition(() => {
                    router.push(`${basePath}?page=${numb}`);
                  });
                }}
              >
                {numb}
              </button>
           
          ))}
        </div>
        {totalPages > startpage + 2 && (
          <button
            className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30"
            onClick={() => {
              if (startpage + 2 >= totalPages) return;
              setStartPage((prev) => prev + 3);
            }}
          >
            <ChevronRight size={15} />
          </button>
        )}
      </div>
    </div>)
  );
}
