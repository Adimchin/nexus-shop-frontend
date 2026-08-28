"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function FilterSection() {
  const [filterValues, setFilterValues] = useState<{
    categories: string;
    sort: string;
    search: string
  }>({
    categories: "All",
    sort: "None",
    search: ''
  });

  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  const handleFilterChange = (e: any) => {
    e.preventDefault();
    const nextValues = {
      ...filterValues,
      [e.target.name]: e.target.value,
    };
    setFilterValues(nextValues);
     startTransition(() => {
      router.push(
        `?page=1&categories=${nextValues.categories}&sort=${nextValues.sort}&search=${nextValues.search}`,
      );
    });
  };
  
  return (
    <section className="relative rounded-md border border-[#6F778E]/30 px-4 py-3 flex flex-col sm:flex-col md:flex-row gap-3 flex-wrap items-stretch md:items-start sm:justify-end">
      {isPending ? (
        <div className="flex justify-center items-center z-10 transition-opacity duration-300 ease-in-out pointer-events-none p-5 w-full">
          filtering...
        </div>
      ) : (
        <>
          <div className="flex flex-col md:flex-row gap-4 sm:flex-wrap md:flex-nowrap flex-2 text-sm">
            <p className="border rounded-md border-[#6F778E]/20 items-center gap-2 px-3 py-2 font-semibold flex flex-2">
              <Search size={14} className="text-[#6F778E] " />
              <input
                name="search"
                onChange={handleFilterChange}
                value={filterValues.search}
                type="text"
                placeholder="Search Inventory..."
                className=" text-black text-sm font-medium focus:outline-0 w-full min-w-30"
              ></input>
            </p>
            <p>
              <select
                name="categories"
                value={filterValues.categories}
                onChange={handleFilterChange}
                id=""
                className="rounded-md border border-[#6F778E]/30 px-4 py-3 w-full min-w-27.5"
              >
                <option value="All">All</option>
                <option value="electronics">Electronics</option>
                <option value="furniture">Furniture</option>
                <option value="books">Books</option>
              </select>
            </p>
            <p>
              <select
                name="status"
                id=""
                className="rounded-md border border-[#6F778E]/30 px-4 py-3 w-full min-w-27.5"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </p>
          </div>
          <div className="flex md:flex-row gap-3 text-sm md:items-center flex-col">
            <p className="font-sm text-[#6F778E]/80 hidden md:block">
              sort-by:
            </p>
            <p className="">
              <select
                name="sort"
                value={filterValues.sort}
                onChange={handleFilterChange}
                id=""
                className="rounded-md border border-[#6F778E]/30 px-4 py-3 min-w-27.5 w-full"
              >
                <option value="newest-first">Newest First</option>
                <option value="oldest-first">Oldest First</option>
              </select>
            </p>
          </div>
        </>
      )}
    </section>
  );
}
