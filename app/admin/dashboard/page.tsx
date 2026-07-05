import { DashboardCards } from "@/components/admin/dashboard/DashboardCards";
import { Truck } from "lucide-react";
import { List } from "lucide-react";

export default function AdminDashboard() {
  return (
    <main className="mx-5 sm:ml-62.5 mt-25">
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
        <div className="flex-2 bg-white border rounded-lg border-[#6F778E]/20 pb-6 min-w-[360px] ">
          <p className="flex justify-between items-center bg-gray-50 py-6 px-4">
            <span className="font-semibold text-xl text-black/90">
              Recent Products
            </span>
            <span className="text-blue-500 cursor-pointer text-sm hover:underline">
              View all
            </span>
          </p>
          <div className="overflow-x-auto w-full min-w-0">
            <table className="px-4 w-full border-separate border-spacing-y-5">
              <thead>
                <tr className="text-left text-[#6F778E]/80 text-sm">
                  <th>Product</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="pr-12">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                        <img
                          className="w-full h-full object-cover"
                          data-alt="Product thumbnail showing a sleek, modern premium mechanical keyboard with minimalist white keycaps against a very light gray studio background. Professional product photography lighting."
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAF75xQUy8VN1Ki8he7MPL-c1j0ALq-VhBtZuXb3vaBWGZuhBFOa_clCoYDOewbupA-hPVna2DXcLoaZGg-0zwXVEJJm9Z5_wd2YH7A0KWF-K4yn-nJ-oeB0iJ13TPp4WxVwLpOnnYlpReCLucVFBuYWJ5yLok8oLGtfy5CaJOvN4J_VP0gOYcPj75jXpvkm-KB1lEVx6gHrl1ayCChmpRmvOn5mpuAFbz9xUnhXopXbBEsai3OZmFhwJpODJg77aX5O95rsX_03Dk"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          ProType Keyboard V2
                        </p>
                        <p className="font-mono text-xs text-slate-500 mt-1">
                          SKU: PTK-V2-WHT
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="pr-12">Electronics</td>
                  <td className="pr-12">100</td>
                  <td>
                    <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-semibold text-xs">
                      In Stock
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* */}
        <div className="">
          <div className="p-5 border bg-white rounded-lg border-[#6F778E]/20 w-70 space-y-2">
            <p className="font-medium text-xl text-black/90">
              Quick Actions
            </p>
            <p className="px-4 py-3 space-x-4 bg-blue-700 text-white rounded-lg flex items-center font-semibold">
              <span className="text-xl">+</span>
              <span className="cursor-pointer text-sm hover:underline">
                Add Product
              </span>
            </p>
            <p className="px-4 py-3 space-x-4 bg-[#6F778E]/10 text-black rounded-lg flex items-center">
              <List size={18} className="text-black/80"/>
              <span className="cursor-pointer text-sm hover:underline">
                Manage Categories
              </span>
            </p>
            <p className="px-4 py-3 space-x-4 bg-[#6F778E]/10  text-black rounded-lg flex items-center">
              <Truck size={18} className="text-black/80"/>
              <span className="cursor-pointer text-sm hover:underline">
                Review Shipment
              </span>
            </p>
          </div>
          <div></div>
        </div>
      </section>
    </main>
  );
}
