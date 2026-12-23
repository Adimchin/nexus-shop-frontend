import { ProductSection } from "@/components/admin/products/productsSection";
import { Image } from "lucide-react";
import Link from "next/link";

export default async function CategoriesPage({searchParams}: {searchParams: Promise<{page?: string}>}) {

  const params = await searchParams;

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
          <Link
            href="/admin/categories/add"
            className="px-4 py-1 space-x-4 bg-blue-700 text-white rounded-lg flex items-center font-semibold hover:bg-blue-800 transition-colors"
          >
            <span className="text-xl">+</span>
            <span className="cursor-pointer text-sm">New Category</span>
          </Link>
        </div>
      </section>

      <section className=" flex flex-wrap gap-6 items-start">
        <div className="flex-2 rounded-md border border-[#6F778E]/30 flex-wrap min-w-121.27 w-full">
          <p className="text-xl text-black/90 font-semibold py-4 px-6 bg-[#6F778E]/5 border-b border-[#6F778E]/10">
            Product Categories
          </p>
          
          {/* product section*/}
          <ProductSection params={params} page="categories"/>
         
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
