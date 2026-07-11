import { Search } from "lucide-react";
import {
  Check,
  X,
  Pencil,
  Trash,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProductsPage() {
  return (
    <main className="bg-slate-50 pb-8 pt-15 px-5 mt-10 md:ml-52.5 md:pl-10 space-y-5">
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

      <section className="rounded-md border border-[#6F778E]/30 px-4 py-3 flex flex-col md:flex-row gap-3 md:items-center flex-wrap md:justify-end">
        <div className="flex flex-col md:flex-row gap-4 flex-nowrap flex-2 text-sm md:items-center">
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
        <div className="flex flex-col md:flex-row md:items-center gap-3 text-sm">
          <p className="font-sm text-[#6F778E]/80 hidden md:block">sort-by:</p>
          <p className="min-w-27.5">
            <select
              name="sort-by"
              id=""
              className="rounded-md border border-[#6F778E]/30 px-4 py-3 w-full"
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
              <tr className="bg-white border-b border-[#6F778E]/20  border-group hover:bg-[#6F778E]/10 transition-colors">
                <td className="px-6 py-4 w-[1000px]">
                  <div className="w-15 h-15 rounded-md overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="A sleek, minimalist wireless over-ear headphone in matte white, photographed on a clean light gray background with soft studio lighting, high-end e-commerce style."
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXGVp5vr9y-Io0vp9XwLxz7Tv0Ajyv9ohgpr_BD-N9exCZH-BENnnMRvhhfF72mNkofjpWA3TyRZDt6K38BQZuvGnlbNL-yfpqsyFMDkO82MOzE6-4AbnLgZBkkPzwv2d9Z8SFdj135KUJ6JFnnbnqG1n4EX9yRX89baDaZFw4IWHE6vYBsYSAQUvXvyNLCM9Od9Bq1Ttdrq9xyrQibyZDksiQoITQqUb6Z_kC1UE1MYjxBW3k6XwLtdoWg88mE3Z2Ws0HU22HypI"
                    />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-label-md text-label-md text-on-surface font-semibold group-hover:text-primary transition-colors">
                    Aura Pro Wireless Headphones
                  </div>
                  <div className="font-mono-label text-mono-label text-on-surface-variant mt-0.5">
                    SKU: HD-0921-W
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-surface-container text-on-surface-variant font-mono-label text-mono-label border border-outline-variant/50">
                    Electronics
                  </span>
                </td>
                <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                  $249.00
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-body-md text-body-md text-on-surface">
                      124
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="material-symbols-outlined text-amber-400 [font-variation-settings:'FILL'_1] text-xl">
                    <Check size={15} />
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-label-sm text-label-sm border border-emerald-200/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                    Published
                  </span>
                </td>
                <td className="px-6 py-4 font-mono-label text-mono-label text-on-surface-variant">
                  Oct 24, 2023
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-md transition-colors"
                      title="Edit"
                    >
                      <span className="material-symbols-outlined text-lg">
                        <Pencil size={17} />
                      </span>
                    </button>
                    <button
                      className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container/50 rounded-md transition-colors"
                      title="Delete"
                    >
                      <span className="material-symbols-outlined text-lg">
                        <Trash size={17} />
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="bg-white border-b  border-[#6F778E]/20   group hover:bg-[#6F778E]/10 transition-colors">
                <td className="px-6 py-4 w-[1000px]">
                  <div className="w-15 h-15 rounded-md overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="A sleek, minimalist wireless over-ear headphone in matte white, photographed on a clean light gray background with soft studio lighting, high-end e-commerce style."
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXGVp5vr9y-Io0vp9XwLxz7Tv0Ajyv9ohgpr_BD-N9exCZH-BENnnMRvhhfF72mNkofjpWA3TyRZDt6K38BQZuvGnlbNL-yfpqsyFMDkO82MOzE6-4AbnLgZBkkPzwv2d9Z8SFdj135KUJ6JFnnbnqG1n4EX9yRX89baDaZFw4IWHE6vYBsYSAQUvXvyNLCM9Od9Bq1Ttdrq9xyrQibyZDksiQoITQqUb6Z_kC1UE1MYjxBW3k6XwLtdoWg88mE3Z2Ws0HU22HypI"
                    />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-label-md text-label-md text-on-surface font-semibold group-hover:text-primary transition-colors">
                    Aura Pro Wireless Headphones
                  </div>
                  <div className="font-mono-label text-mono-label text-on-surface-variant mt-0.5">
                    SKU: HD-0921-W
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-surface-container text-on-surface-variant font-mono-label text-mono-label border border-outline-variant/50">
                    Electronics
                  </span>
                </td>
                <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                  $249.00
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-body-md text-body-md text-on-surface">
                      124
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="material-symbols-outlined text-amber-400 [font-variation-settings:'FILL'_1] text-xl">
                    <X size={16} />
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-label-sm text-label-sm border border-emerald-200/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                    Published
                  </span>
                </td>
                <td className="px-6 py-4 font-mono-label text-mono-label text-on-surface-variant">
                  Oct 24, 2023
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-md transition-colors"
                      title="Edit"
                    >
                      <span className="material-symbols-outlined text-lg">
                        <Pencil size={17} />
                      </span>
                    </button>
                    <button
                      className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container/50 rounded-md transition-colors"
                      title="Delete"
                    >
                      <span className="material-symbols-outlined text-lg">
                        <Trash size={17} />
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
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
