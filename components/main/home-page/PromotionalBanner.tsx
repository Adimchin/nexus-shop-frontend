import { ArrowRight, BadgePercent, Headphones, Watch, Zap } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

const dealAreas = [
  { icon: Headphones, label: "Audio deals" },
  { icon: Watch, label: "Wearables" },
  { icon: Zap, label: "Charging gear" },
];

export default function PromotionalBanner() {
  return (
    <section
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 md:px-8 md:py-16"
      id="deals"
    >
      <Reveal variant="scale">
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-xl">
        {/* Layered glow so the panel has depth instead of reading as one flat block */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl transition-transform duration-700 group-hover:scale-125"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/3 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl transition-transform duration-700 group-hover:-translate-y-6"
        />

        <div className="relative grid grid-cols-1 items-center lg:grid-cols-12">
          <div className="space-y-5 p-8 md:p-12 lg:col-span-7 lg:p-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
              </span>
              Selected Deals
            </span>

            <h2 className="text-2xl font-bold leading-tight tracking-tight text-white md:text-4xl">
              Great Tech.{" "}
              <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                Better Deals.
              </span>
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-slate-300">
              Look for discount badges on selected audio, wearables, charging
              gear, and workspace essentials.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {dealAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <Link
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-white"
                    href="/deals"
                    key={area.label}
                  >
                    <Icon className="text-indigo-300" size={14} />
                    {area.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                className="group/button inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 transition-colors duration-200 hover:bg-indigo-500"
                href="/deals"
              >
                Explore Deals
                <ArrowRight
                  className="transition-transform duration-200 group-hover/button:translate-x-1"
                  size={17}
                />
              </Link>
            </div>
          </div>

          <div className="relative h-64 min-h-72 overflow-hidden sm:h-80 lg:col-span-5 lg:h-full">
            <img
              alt="Curated wireless earbuds, aluminum USB-C hub, and wireless charging pad"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEKgc1jRkM7L8nrWXQ5Dqyp7bLp4XIJCFuPU-JmLUSf4q2XCxRplV7f05w_0FCXCG-JuUqt3k_OOICK3ybBgxWyApa6iHMQBfcE2gBd6_2YIBwOZ802FZAlNKaRM2HwFieL7KjtmRckD5wl1dX-d59OFMeaM7zr4wdDfCvXO7ic7h0jE-Kp9TXjeKgzhvfqfPhCNA5sxgd-YXyCnNAkjP_pnBurmnwlnhTeZml2BU"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-slate-950/45 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/15 bg-slate-950/75 px-4 py-3 shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <BadgePercent size={18} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white">
                  Discounted picks
                </span>
                <span className="block text-xs text-slate-300">
                  Prices marked down in store
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
