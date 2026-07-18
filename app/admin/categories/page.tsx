import { Trash, Pencil, ChevronRight, ChevronLeft, Image } from "lucide-react";

export default function CategoriesPage() {
  return (
    <main className="bg-slate-50 sm:ml-52.5 sm:pl-10 px-5 pt-25 space-y-7 pb-4 min-h-fit h-screen">
      <section className="flex justify-between">
        <div className="space-y-2">
          <p className="text-2xl text-black/90 font-semibold">Categories</p>
          <p className="text-[#6F778E]/80 text-sm">
            Manage your categories and store configurations
          </p>
        </div>
        <div>
          <p className="px-4 py-1 space-x-4 bg-blue-700 text-white rounded-lg flex items-center font-semibold">
            <span className="text-xl">+</span>
            <span className="cursor-pointer text-sm ">New Category</span>
          </p>
        </div>
      </section>

      <section className=" flex flex-wrap gap-6 items-start">
        <div className="flex-2 rounded-md border border-[#6F778E]/30 flex-wrap min-w-121.27 w-full">
          <p className="text-xl text-black/90 font-semibold py-4 px-6 bg-[#6F778E]/5 border-b border-[#6F778E]/10">
            Product Categories
          </p>
          <div className="overflow-x-auto min-w-0 w-full">
            <table className="w-full text-sm bg-white min-w-120">
              <thead>
                <tr className="text-left text-[#6F778E]/80 text-sm bg-[#6F778E]/5 uppercase border-b border-[#6F778E]/20">
                  <th className="px-6 py-2">Category Name</th>
                  <th className="px-6 py-2 text-center">Products</th>
                  <th className="pr-6 py-2 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#6F778E]/20">
                  <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                    Electronics
                  </td>
                  <td className="text-center px-6 py-4">
                    <span className="py-1 text-[#6F778E]/90 px-5 rounded-full bg-[#6F778E]/20 font-semibold">
                      1288
                    </span>
                  </td>
                  <td className="px-6 py-4 text-end">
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
                <tr className="border-b border-[#6F778E]/20">
                  <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                    Electronics
                  </td>
                  <td className="text-center px-6 py-4">
                    <span className="py-1 text-[#6F778E]/90 px-5 rounded-full bg-[#6F778E]/20 font-semibold">
                      1288
                    </span>
                  </td>
                  <td className="px-6 py-4 text-end">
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
              <button className="cursor-pointer hover:bg-surface-container/50 rounded-md p-2 border border-[#6F778E]/30">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
        <div className=" w-70 rounded-md border border-[#6F778E]/30 p-4 space-y-4">
          <p className="flex pb-4 border-b-2 border-[#6F778E]/20">
            <span className="text-xl text-black/90 font-semibold">
              Store configuration
            </span>
          </p>
          <form>
            <div>
              <p className="text-sm text-[#6F778E]">Store Name</p>
              <p className="mb-4">
                <input
                  type="text"
                  className="border border-[#6F778E]/30 rounded-md p-2 w-full focus:outline-none"
                />
              </p>
            </div>
            <div>
              <p className="text-sm text-[#6F778E]">Store Logo</p>
              <div className="mb-4 border border-[#6F778E]/30 rounded-md p-3 flex items-center gap-3 bg-[#6F778E]/8">
                <span className="text-[#6F778E] border border-[#6F778E]/30 rounded-md p-3">
                  <Image size={19} />
                </span>
                <div className="text-sm text-[#6F778E] ">
                  <p className="text-blue-500">Click to upload</p>
                  <p>Svg, Png, Jpg</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm text-[#6F778E]">Base Currency</p>
              <p className="mb-4">
                <select
                  value={"$US DOLLAR"}
                  className="border border-[#6F778E]/30 rounded-md p-2 w-full focus:outline-none"
                >
                  <option value=""> USD ($) US - Dollar</option>
                </select>
              </p>
            </div>
             <div>
              <p className="text-sm text-[#6F778E]">Default Shipping Fee</p>
              <p className="mb-4 flex items-center gap-3 border border-[#6F778E]/30 rounded-md py-2 px-4 w-full">
                <span>$</span>
                <input
                type="number"
                  placeholder="15"
                  className="focus:outline-none min-w-0"
                />
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
