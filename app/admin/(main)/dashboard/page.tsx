import { DashboardCards } from "@/components/admin/dashboard/DashboardCards";
import { ProductSection } from "@/components/admin/products/productsSection";
import { Truck } from "lucide-react";
import { List } from "lucide-react";

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="bg-slate-50 sm:ml-52.5 sm:pl-10 mt-10 px-5 pt-15">
      <section className="mb-7">
        <p className="text-4xl text-black/90 font-bold">Good morning, Admin</p>
        <p className="font-sm text-[#6F778E]/80">
          Here&apos;s what&apos;s happening with your inventory today.
        </p>
      </section>

      <section className="grid mb-7 grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <DashboardCards />
      </section>

      <section className="flex sm:flex-row flex-wrap flex-col gap-5">
        <div className="flex-2 bg-white border rounded-lg border-[#6F778E]/20 min-w-[360px] w-full">
          <p className="flex justify-between items-center bg-gray-50 py-6 px-4">
            <span className="font-semibold text-xl text-black/90">
              Recent Products
            </span>
            <span className="text-blue-500 cursor-pointer text-sm ">
              View all
            </span>
          </p>
          <ProductSection params={params} page="dashboard" />
        </div>
        {/* */}
        <div className="">
          <div className="p-5 border bg-white rounded-lg border-[#6F778E]/20 w-70 space-y-2">
            <p className="font-medium text-xl text-black/90">Quick Actions</p>
            <p className="px-4 py-3 space-x-4 bg-[#6F778E]/10 text-black rounded-lg flex items-center">
              <List size={18} className="text-black/80" />
              <span className="cursor-pointer text-sm ">Manage Categories</span>
            </p>
            <p className="px-4 py-3 space-x-4 bg-[#6F778E]/10  text-black rounded-lg flex items-center">
              <Truck size={18} className="text-black/80" />
              <span className="cursor-pointer text-sm ">Review Shipment</span>
            </p>
          </div>
          <div></div>
        </div>
      </section>
    </main>
  );
}
