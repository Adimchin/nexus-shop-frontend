import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PromotionalBanner() {
  return (
    <section
      className="max-w-7xl mx-auto scroll-mt-20 px-4 md:px-8 py-14 md:py-16"
      id="deals"
    >
      <div className="relative bg-slate-950 text-white rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.22),transparent_50%)]"
        />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-8 md:p-12 lg:p-14 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 text-xs font-semibold">
              Selected Deals
            </span>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Great Tech. Better Deals.
            </h2>
            <p className="text-base text-slate-300 max-w-lg leading-relaxed">
              Look for discount badges on selected audio, wearables, charging
              gear, and workspace essentials.
            </p>
            <div className="pt-2">
              <Link
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors duration-200"
                href="/deals"
              >
                Explore Deals
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-72">
            <img
              alt="Curated wireless earbuds, aluminum USB-C hub, and wireless charging pad"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEKgc1jRkM7L8nrWXQ5Dqyp7bLp4XIJCFuPU-JmLUSf4q2XCxRplV7f05w_0FCXCG-JuUqt3k_OOICK3ybBgxWyApa6iHMQBfcE2gBd6_2YIBwOZ802FZAlNKaRM2HwFieL7KjtmRckD5wl1dX-d59OFMeaM7zr4wdDfCvXO7ic7h0jE-Kp9TXjeKgzhvfqfPhCNA5sxgd-YXyCnNAkjP_pnBurmnwlnhTeZml2BU"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
