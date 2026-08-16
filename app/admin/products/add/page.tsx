'use client'
import { Save } from "lucide-react";
export default function AddProductsPage() {
  return (
    <>
       <main className="bg-slate-50 pb-8 pt-25 px-5 sm:ml-52.5 sm:pl-10 space-y-5 h-screen min-h-fit">
        {/* Main Form Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-16 relative">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column (Main details) */}
            <div className="lg:col-span-2 space-y-6 order-1 lg:order-none">
              {/* Basic Info Card */}
              <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Basic Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Product Name
                    </label>
                    <input
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                      placeholder="e.g., Ergonomic Office Chair"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Slug (URL)
                    </label>
                    <div className="flex flex-col sm:flex-row">
                      <span className="inline-flex items-center px-3 rounded-t-lg sm:rounded-t-none sm:rounded-l-lg border border-slate-200 bg-slate-50 text-slate-500 font-mono text-xs h-10 sm:h-auto border-b-0 sm:border-b sm:border-r-0">
                        store.com/p/
                      </span>
                      <input
                        className="flex-1 min-w-0 bg-white border border-slate-200 rounded-b-lg sm:rounded-b-none sm:rounded-r-lg p-2 font-mono text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                        placeholder="ergonomic-office-chair"
                        type="text"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Description
                    </label>
                    <textarea
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all resize-y"
                      placeholder="Detailed product description..."
                      rows={4}
                    ></textarea>
                  </div>
                </div>
              </section>
              {/* Images Card */}
              <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Media
                </h2>
                <div
                  className="border-2 border-dashed border-slate-200 rounded-lg p-6 md:p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-all duration-200 cursor-pointer mb-4"
                  id="dropzone"
                >
                  <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">
                    cloud_upload
                  </span>
                  <p className="text-sm font-medium text-slate-900 text-center">
                    Click or drag images to upload
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    PNG, JPG up to 10MB
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                  {/* Image 1 */}
                  <div className="relative group aspect-square rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="A clean, minimalist product photograph of a modern ergonomic office chair"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB16V9ox_D1wk3fRiO-nJTdDp4E7AxpKVOpXU0YLtVQ4_hRWX6nkgXriUIaqoks4u7kponrbr4SnAv3Z5GLQZk_d_KgRSLOvZQTD_fYHEg8YyLBRzkJYSmuIuYr2PxTJPqAeDqkAhEyMCUtL-cMWCXEttwNf5KFQ1j4cdEVZgDAglYYEuzqJKxTQhvnfuZomh0mZqA7ELs6cCvpTuFwrP4-tkyvYHfz84km4NcaxSnoswtErQ34NqEum8gEAQs6VjHxDNiXjoN3IX0"
                    />
                    <button className="absolute top-2 right-2 p-1 bg-white/80 rounded backdrop-blur opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity hover:bg-red-50 text-red-600">
                      <span className="material-symbols-outlined text-base">
                        delete
                      </span>
                    </button>
                    <div className="hidden sm:block absolute bottom-0 left-0 w-full bg-white/90 px-2 py-1 font-mono text-xs text-slate-900 border-t border-slate-200 truncate">
                      front_view.jpg
                    </div>
                  </div>
                  {/* Image 2 */}
                  <div className="relative group aspect-square rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="Close-up of adjustable armrest mechanism"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvdVQMPn0WOhHDfr8IGx5TmmzN8TA4nQZCd6LRHY7WCJfLQR8OM72Wt5fmPsXWc1zbiqpS7D89utRQt4X8xbUN89_w1ELXvehRBOLBUtXA7Ap9jojfE2naSCU28uJrAHicUkxxkF_k25AIs1y77B2UaY_j0tn5GBMC3nejwoyZNMZOr6EyWxIhM60qtDLJrI1vTnvSsjX5bcvyD4oHiBrDGeFgAS5sOOv9FtXLPbYo41WxI9c1mV2S0aa_Q0UAuWjDXBVod7ry68g"
                    />
                    <button className="absolute top-2 right-2 p-1 bg-white/80 rounded backdrop-blur opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity hover:bg-red-50 text-red-600">
                      <span className="material-symbols-outlined text-base">
                        delete
                      </span>
                    </button>
                  </div>
                  <div className="aspect-square rounded-lg border border-dashed border-slate-200 flex items-center justify-center bg-white hover:bg-slate-50 cursor-pointer transition-colors">
                    <span className="material-symbols-outlined text-slate-400">
                      add
                    </span>
                  </div>
                </div>
              </section>
              {/* Pricing & Inventory */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-semibold text-slate-900 mb-4">
                    Pricing
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Regular Price
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-slate-500 text-sm">$</span>
                        </div>
                        <input
                          className="w-full bg-white border border-slate-200 rounded-lg pl-8 p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                          placeholder="0.00"
                          type="text"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Discounted Price
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-slate-500 text-sm">$</span>
                        </div>
                        <input
                          className="w-full bg-white border border-slate-200 rounded-lg pl-8 p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                          placeholder="0.00"
                          type="text"
                        />
                      </div>
                    </div>
                  </div>
                </section>
                <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-semibold text-slate-900 mb-4">
                    Inventory
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        SKU
                      </label>
                      <input
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 font-mono text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all uppercase"
                        placeholder="e.g., CHR-001-BLK"
                        type="text"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Available Stock
                      </label>
                      <input
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                        placeholder="0"
                        type="number"
                      />
                    </div>
                  </div>
                </section>
                {/*  Bottom Bar */}
        <div className="bg-white border-t border-slate-200 p-4 flex flex-col sm:flex-row justify-end gap-4 shadow-sm">
          <button className="w-full sm:w-auto px-6 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm font-medium hover:bg-slate-50 transition-colors duration-200">
            Cancel
          </button>
          <button className="w-full sm:w-auto px-6 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors duration-200 flex items-center gap-2">
            <Save size={16}/>
            <span className="text-nowrap">Save Product</span>
          </button>
        </div>
              </div>
            </div>
            {/* Right Column (Sidebar details) */}
            <div className="space-y-6 order-2 lg:order-none">
              {/* Publishing */}
              <section className="bg-white border border-slate-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Publishing
                </h2>
                <div className="space-y-4">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="block text-sm font-medium text-slate-900">
                        Publish Product
                      </span>
                      <span className="block text-xs text-slate-500">
                        Make visible to customers
                      </span>
                    </div>
                    <div className="relative inline-block w-10 h-5 align-middle select-none">
                      <input
                        className="peer sr-only"
                        id="toggle1"
                        name="toggle"
                        type="checkbox"
                      />
                      <div className="block w-10 h-5 rounded-full bg-slate-200 border border-slate-200 transition-colors duration-200 ease-in-out peer-checked:bg-indigo-100 peer-checked:border-indigo-600"></div>
                      <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-2 border-slate-200 transition-transform duration-200 ease-in-out peer-checked:translate-x-full peer-checked:border-indigo-600 peer-checked:bg-indigo-600"></div>
                    </div>
                  </label>
                  <hr className="border-slate-200" />
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="block text-sm font-medium text-slate-900">
                        Featured
                      </span>
                      <span className="block text-xs text-slate-500">
                        Show on homepage
                      </span>
                    </div>
                    <div className="relative inline-block w-10 h-5 align-middle select-none">
                      <input
                        className="peer sr-only"
                        id="toggle2"
                        name="toggle"
                        type="checkbox"
                      />
                      <div className="block w-10 h-5 rounded-full bg-slate-200 border border-slate-200 transition-colors duration-200 ease-in-out peer-checked:bg-indigo-100 peer-checked:border-indigo-600"></div>
                      <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-2 border-slate-200 transition-transform duration-200 ease-in-out peer-checked:translate-x-full peer-checked:border-indigo-600 peer-checked:bg-indigo-600"></div>
                    </div>
                  </label>
                </div>
              </section>
            </div>
          </div>
          {/* Bottom spacing */}
          <div className="h-24 md:h-12"></div>
        </div>

      </main>
    </>
  );
}
