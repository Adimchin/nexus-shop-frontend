"use client";
import type { TransitionStartFunction } from "react";
import { useEffect, useState, type ChangeEvent } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import nexusShopBaseUrl from "@/api/nexushopApi";

type filterSectionProp = {
  startTransition: TransitionStartFunction;
  page: string;
};

type Categories = {
  name: string;
  id: string;
}[];

export function FilterSection({ startTransition, page }: filterSectionProp) {
  const [filterValues, setFilterValues] = useState<{
    category: string;
    sort: string;
    search: string;
  }>({
    category: "All",
    sort: "None",
    search: "",
  });

  const [categories, setCategories] = useState<Categories>([]);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await fetch(`${nexusShopBaseUrl}/api/v1/categories`);
        const { data, error } = await res.json();
        if (error) {
          console.log(error);
          return { error };
        }
        
        setCategories(data);
        return { data };
      } catch (err) {
        console.error(err);
      }
    };

    getCategories();
  }, []);

  console.log(categories)

  const router = useRouter();

  const handleFilterChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    e.preventDefault();
    const nextValues = {
      ...filterValues,
      [e.currentTarget.name]: e.currentTarget.value,
    };
    setFilterValues(nextValues);
    startTransition(() => {
      router.push(
        `?page=1&categories=${nextValues.category}&sort=${nextValues.sort}&search=${nextValues.search}`,
      );
    });
  };

  return (
    <section className="relative rounded-md border border-[#6F778E]/30 px-4 py-3 mb-6 flex flex-col sm:flex-col md:flex-row gap-3 flex-wrap items-stretch md:items-start sm:justify-end">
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
              name="category"
              value={filterValues.category}
              onChange={handleFilterChange}
              id=""
              className="rounded-md border border-[#6F778E]/30 px-4 py-3 w-full min-w-27.5"
            >
              <option value="All">All</option>

              {categories?.map((category) => (
                <option value={category.id} key={category.id}>{category.name}</option>
              ))}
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
          <p className="font-sm text-[#6F778E]/80 hidden md:block">sort-by:</p>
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
    </section>
  );
}
