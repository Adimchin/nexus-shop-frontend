import { ArrowRight, ShieldCheck, Truck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800/80">
      {/* Subtle studio lighting backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(51,65,85,0.28),transparent_60%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Copy */}
          <Reveal className="lg:col-span-6 space-y-6" variant="left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-xs font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              2026 Flagship Tech Collection
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              Precision Gear.
              <span className="block text-slate-400">Built for Everyday.</span>
            </h1>

            <p className="text-base md:text-lg text-slate-300 max-w-xl leading-relaxed">
              Discover studio-grade wireless audio, minimalist wearables, and
              high-output charging hardware engineered for focus, reliability,
              and clean desk setups.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors duration-200 shadow-lg shadow-indigo-950/50"
                href="/shop"
              >
                Shop Products
                <ArrowRight size={17} />
              </Link>
              <Link
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/5 border border-white/15 text-white text-sm font-medium hover:bg-white/10 transition-colors duration-200"
                href="/categories"
              >
                Browse Categories
              </Link>
            </div>

            {/* Compact Hardware Trust Strip */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck size={16} className="text-indigo-400 shrink-0" />
                <span>Curated Tech</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 size={16} className="text-indigo-400 shrink-0" />
                <span>Clear Pricing</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Truck size={16} className="text-indigo-400 shrink-0" />
                <span>Secure Sign-in</span>
              </div>
            </div>
          </Reveal>

          {/* Hero Visual Showcase */}
          <Reveal className="lg:col-span-6" delay={150} variant="right">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
              <img
                alt="Curated NexusShop studio electronics including wireless headphones, aluminum smartwatch, compact speaker, and braided USB-C cables"
                className="w-full h-80 sm:h-96 lg:h-[440px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJCJc78nAK3DQmxG7ZBi8Yq6ZJQwMHuZwmaTaqbQkyEQOp-lebosLImFbnWYrd9ucwLrItUBzFbqyry6eUjEtOdRgIVMHgA4rLF4-KC4bypegz9wHKe90b5jqh1nMmdMZfMz6wyZe1XJFH9bpGZeJhQYZtFpZzxeum82Eh5gfDqJ5WBmC3rz0HoLWAgsvssvUPEvLGrAbKDWUHHsPCVb6fK1S_FevX8fxs-3PUJXQ"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                    Editor&rsquo;s Pick
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Nexus Studio Desk Bundle
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-semibold text-white shrink-0">
                  Featured gear from ₦18,000
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
