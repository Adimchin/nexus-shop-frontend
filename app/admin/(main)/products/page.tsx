import { Suspense } from "react";
import Link from "next/link";
import { ProductSection } from "@/components/admin/products/productsSection";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    category?: string;
    sort?: string;
    search?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <main className="bg-slate-50 pb-8 pt-25 px-5 sm:ml-52.5 sm:pl-10 space-y-5 h-screen min-h-fit">
      <section className="flex justify-between">
        <div className="space-y-2">
          <p className="text-2xl text-black/90 font-semibold">Products</p>
          <p className="text-[#6F778E]/80 text-sm">Manage your products</p>
        </div>
        <div>
          <Link
            href={"/admin/products/add"}
            className="px-4 py-1 space-x-4 bg-blue-700 text-white rounded-lg flex items-center font-semibold"
          >
            <span className="text-xl">+</span>
            <span className="cursor-pointer text-sm ">Add Product</span>
          </Link>
        </div>
      </section>

     
        <Suspense fallback={<LoadingSpinner size={14} />}>
          <ProductSection params={params} page="products" />
        </Suspense>
      
    </main>
  );
}
