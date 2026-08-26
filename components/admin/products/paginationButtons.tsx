"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import Link from "next/link";
import { start } from "repl";

export function PaginationButtons({
  totalPages,
  currentPage,
}: {
  totalPages: number;
  currentPage: number;
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const [startpage, setStartPage] = useState(1);
  return (
    <div className="pt-3 px-4 text-sm flex items-center justify-between text-on-surface-variant">
      <p>
        Showing Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <button
          className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30"
          onClick={() => {
            if(startpage <= 0) return;
            setStartPage((prev) => prev - 3);
          }}
        >
          <ChevronLeft size={15} />
        </button>
        <div className="flex items-center gap-4 text-sm">
          {isPending
            ? (<p className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />)
            : Array.from({ length: Math.min(3 ,totalPages -startpage+1) }, (_, i) => startpage + i).map(
                (numb: number) => (
                  <Link href={`/admin/products?page=${numb}`} key={numb}>
                    <button
                      className="cursor-pointer"
                      onClick={() => {
                        startTransition(() => {
                          router.push(`/admin/products?page=${numb}`);
                        });
                      }}
                    >
                      {numb}
                    </button>
                  </Link>
                ),
              )}
        </div>
        <button className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30"  onClick={() => {
            if(startpage + 2 >= totalPages) return;
            setStartPage((prev) => prev + 3);
          }}>
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
