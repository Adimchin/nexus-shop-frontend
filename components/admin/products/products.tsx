import {
  Check,
  X,
  Pencil,
  Trash,
} from "lucide-react";

export default function Products() {
  return (
   <>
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
   </>
  );
}
