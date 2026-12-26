import { HeroSection } from "@/components/main/home-page/HeroSection";
import { MainHeader } from "@/components/main/MainHeader";
import { MainFooter } from "@/components/main/MainFooter";
import { Categories } from "@/components/main/home-page/Categories";
import { HomeSectionHeader } from "@/components/main/home-page/HomeSectionHeader";
import { HomeProducts } from "@/components/main/home-page/HomeProducts";
import { ShieldCheck, Lock, Truck, Headphones } from "lucide-react";
import { Suspense } from "react";
import { CategoriesSkeleton } from "@/components/main/home-page/CategoriesSkeleton";
import { HomeProductsSkeleton } from "@/components/main/home-page/HomeProductsSkeleton";
import { getUserService } from "@/services/nexushop/userServices";
import { verifyAdminService } from "@/services/nexushop/authServices";
import { cookies } from "next/headers";
import PromotionalBanner from "@/components/main/home-page/PromotionalBanner";
import { Reveal } from "@/components/shared/Reveal";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Curated Tech",
    description: "Audio, wearables, laptops, and accessories selected for everyday setups.",
  },
  {
    icon: Lock,
    title: "Secure Sign-in",
    description: "Your account is protected with verified email sign-in.",
  },
  {
    icon: Truck,
    title: "Clear Pricing",
    description: "See the current price and any discount before you add an item.",
  },
  {
    icon: Headphones,
    title: "Built for Your Setup",
    description: "Shop by department to find gear that fits how you work and play.",
  },
];

async function HeaderWithUser() {
  const cookieStore = await cookies();
  const jwtCookie = cookieStore.get("jwt");

  let data;
  let error;
  let isAdmin = false;

  if (jwtCookie) {
    const token = String(jwtCookie?.value);
    const parsedRes = await getUserService(token);
    data = parsedRes.data;
    error = parsedRes.error;

    const adminRes = await verifyAdminService(token);
    isAdmin = !adminRes.error;
  }

  if (error) {
    console.log("Getting user error", error);
  }

  return <MainHeader user={data} isAdmin={isAdmin} />;
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<MainHeader user={undefined} isAdmin={false} />}>
        <HeaderWithUser />
      </Suspense>

      <main className="bg-white">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Category Section ("Shop by Category") */}
        <section
          className="max-w-7xl mx-auto scroll-mt-20 px-4 md:px-8 py-14 md:py-20"
          id="categories"
        >
          <Reveal>
          <HomeSectionHeader
            eyebrow="Departments"
            title="Shop by Category"
            description="Find the exact hardware and accessories tailored to your setup"
            actionLabel="All departments"
            actionHref="/categories"
          />
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
            <Suspense fallback={<CategoriesSkeleton />}>
              <Categories />
            </Suspense>
          </div>
        </section>

        {/* 4. Featured Products ("Featured Products") */}
        <section
          className="scroll-mt-20 bg-slate-50/80 border-y border-slate-200/80 py-14 md:py-20"
          id="featured"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Reveal>
          <HomeSectionHeader
              eyebrow="Flagship Picks"
              title="Featured Products"
              description="Handpicked essentials engineered for performance and reliability"
              actionLabel="View all products"
              actionHref="/shop"
            />
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
              <Suspense fallback={<HomeProductsSkeleton />}>
                <HomeProducts type="featured" />
              </Suspense>
            </div>
          </div>
        </section>

        {/* 5. Promotional Banner */}
        <PromotionalBanner />

        {/* 6. New Arrivals ("Just Arrived") */}
        <section
          className="max-w-7xl mx-auto scroll-mt-20 px-4 md:px-8 pb-16 md:pb-20"
          id="new-arrivals"
        >
          <Reveal>
          <HomeSectionHeader
            eyebrow="Latest Drops"
            title="Just Arrived"
            description="Freshly stocked gear ready to ship"
            actionLabel="Shop all products"
            actionHref="/shop"
          />
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            <Suspense fallback={<HomeProductsSkeleton />}>
                <HomeProducts />
              </Suspense>
          </div>
        </section>

        {/* 7. Benefits Section */}
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Reveal key={benefit.title} delay={index * 100} className="h-full">
                  <div
                    className="flex items-start gap-4 bg-white p-5 rounded-xl border border-slate-200/80"
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-950 text-indigo-400 flex items-center justify-center shrink-0">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Newsletter Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-18">
          <Reveal variant="scale">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Nexus Insider
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
                Stay in the Loop
              </h2>
              <p className="text-sm md:text-base text-slate-600 max-w-md">
                Subscribe for early access to new hardware drops, exclusive
                bundle pricing, and setup guides.
              </p>
            </div>
            <div className="lg:col-span-6">
              <form
                className="flex flex-col sm:flex-row gap-3"
                id="newsletter-form"
              >
                <input
                  aria-label="Email address"
                  className="flex-1 px-4 py-3.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  placeholder="Enter your email address"
                  required
                  type="email"
                />
                <button
                  className="px-6 py-3.5 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-indigo-600 transition-colors duration-200 shrink-0"
                  type="submit"
                >
                  Subscribe
                </button>
              </form>
              <p
                className="hidden text-xs font-medium text-indigo-600 mt-3"
                id="newsletter-msg"
              >
                Thanks for subscribing! Check your inbox soon.
              </p>
            </div>
          </div>
          </Reveal>
        </section>
      </main>
      {/* 9. Footer */}
      <MainFooter />
    </>
  );
}
