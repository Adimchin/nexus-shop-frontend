import Products from "@/components/admin/products/products";
import { Search } from "lucide-react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProductsPage() {
  return (
    <main className="bg-slate-50 pb-8 pt-15 px-5 mt-10 sm:ml-52.5 sm:pl-10 space-y-5">
      <section className="flex justify-between">
        <div className="space-y-2">
          <p className="text-2xl text-black/90 font-semibold">Products</p>
          <p className="text-[#6F778E]/80 text-sm">Manage your products</p>
        </div>
        <div>
          <p className="px-4 py-1 space-x-4 bg-blue-700 text-white rounded-lg flex items-center font-semibold">
            <span className="text-xl">+</span>
            <span className="cursor-pointer text-sm ">Add Product</span>
          </p>
        </div>
      </section>

      <section className="rounded-md border border-[#6F778E]/30 px-4 py-3 flex flex-col sm:flex-col md:flex-row gap-3 flex-wrap items-stretch md:items-start sm:justify-end">
        <div className="flex flex-col md:flex-row gap-4 sm:flex-wrap md:flex-nowrap flex-2 text-sm">
          <p className="border rounded-md border-[#6F778E]/20 items-center gap-2 px-3 py-2 font-semibold flex flex-2">
            <Search size={14} className="text-[#6F778E] " />
            <input
              type="text"
              placeholder="Search Inventory..."
              className=" text-black text-sm font-medium focus:outline-0 w-full min-w-30"
            ></input>
          </p>
          <p>
            <select
              name="categories"
              id=""
              className="rounded-md border border-[#6F778E]/30 px-4 py-3 w-full min-w-27.5"
            >
              <option value="Electronics">Electronics</option>
              <option value="Furniture">Furniture</option>
              <option value="Books">Books</option>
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
              name="sort-by"
              id=""
              className="rounded-md border border-[#6F778E]/30 px-4 py-3 min-w-27.5 w-full"
            >
              <option value="low-to-high">Name</option>
              <option value="high-to-low">Price</option>
              <option value="newest-first">Newest First</option>
              <option value="oldest-first">Oldest First</option>
            </select>
          </p>
        </div>
      </section>

      <section className="rounded-md border border-[#6F778E]/30">
        <div className="overflow-x-auto text-left pb-4">
          <table className="text-sm text-left text-gray-500 w-full min-w-[900px] whitespace-nowrap custom-scrollbar">
            <thead className="text-xs text-gray-700 uppercase bg-[#6F778E]/10">
              <tr>
                <th className="px-6 py-3">Image</th>
                <th className="px-6 pr-6">Product Name</th>
                <th className="px-6 pr-6">Category</th>
                <th className="px-6 pr-6">Price</th>
                <th className="px-6 pr-6">Stock</th>
                <th className="px-6 pr-6">featured</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
             <Products />
            </tbody>
          </table>
        </div>
        <div className="py-3 px-4 text-sm flex items-center justify-between text-on-surface-variant">
          <p>Showing 1 to 10 of 50 entries</p>
          <div className="flex items-center gap-2">
            <button className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30">
              <ChevronLeft size={15} />
            </button>
            <p className="flex items-center gap-4 text-sm">
              <button>
                1
              </button>
              <button>
                2
              </button>
              <button>
                3
              </button>
            </p>
            <button className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
