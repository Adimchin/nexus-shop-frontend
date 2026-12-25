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
import { cookies } from "next/headers";
import PromotionalBanner from "@/components/main/home-page/PromotionalBanner";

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

  if (jwtCookie) {
    const parsedRes = await getUserService(String(jwtCookie?.value));
    data = parsedRes.data;
    error = parsedRes.error;
  }

  if (error) {
    console.log("Getting user error", error);
  }

  return <MainHeader user={data} />;
}


async function FeaturedSection({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; categoryName?: string; search?: string }>;
}) {
  const { category, categoryName, search } = await searchParams;
  const isFiltered = Boolean(category || search);

  return (
    <section
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50/80 py-14 md:py-20"
      id="featured"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <HomeSectionHeader
          actionHref={isFiltered ? "/#featured" : "#new-arrivals"}
          actionLabel={isFiltered ? "Clear filter" : "See latest products"}
          description={
            search
              ? `Products matching "${search}"`
              : category
                ? `Showing products in ${categoryName ?? "this department"}`
                : "Handpicked essentials engineered for performance and reliability"
          }
          eyebrow={isFiltered ? "Shop" : "Flagship Picks"}
          title={
            search
              ? "Search Results"
              : category
                ? (categoryName ?? "Shop by Category")
                : "Featured Products"
          }
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          <HomeProducts category={category} search={search} type="featured" />
        </div>
      </div>
    </section>
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; categoryName?: string; search?: string }>;
}) {
  return (
    <>
      <Suspense fallback={<MainHeader user={undefined} />}>
        <HeaderWithUser />
      </Suspense>

      <main className="bg-white">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Category Section ("Shop by Category") */}
        <section
          className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20 scroll-mt-20"
          id="categories"
        >
          <HomeSectionHeader
            eyebrow="Departments"
            title="Shop by Category"
            description="Find the exact hardware and accessories tailored to your setup"
            actionLabel="Shop featured"
            actionHref="#featured"
          />
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
            <Suspense fallback={<CategoriesSkeleton />}>
              <Categories />
            </Suspense>
          </div>
        </section>

        {/* 4. Featured / filtered products */}
        <Suspense
          fallback={
            <section className="border-y border-slate-200/80 bg-slate-50/80 py-14 md:py-20">
              <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:gap-5 md:px-8 lg:grid-cols-4 lg:gap-6">
                <HomeProductsSkeleton />
              </div>
            </section>
          }
        >
          <FeaturedSection searchParams={searchParams} />
        </Suspense>

        {/* 5. Promotional Banner */}
        <PromotionalBanner />

        {/* 6. New Arrivals ("Just Arrived") */}
        <section
          className="max-w-7xl mx-auto px-4 md:px-8 pb-16 md:pb-20 scroll-mt-20"
          id="new-arrivals"
        >
          <HomeSectionHeader
            eyebrow="Latest Drops"
            title="Just Arrived"
            description="Freshly stocked gear ready to ship"
            actionLabel="Shop featured"
            actionHref="#featured"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            <Suspense fallback={<HomeProductsSkeleton />}>
                <HomeProducts />
              </Suspense>
          </div>
        </section>

        {/* 7. Benefits Section */}
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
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
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Account call to action */}
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div className="grid items-center gap-8 rounded-2xl bg-slate-950 p-8 text-white md:p-12 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                NexusShop account
              </p>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Keep your tech shopping in one place
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
                Create an account to sign in securely and continue shopping
                across visits.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                href="/auth/signup"
              >
                Create account
              </a>
              <a
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                href="/auth/login"
              >
                Sign in
              </a>
            </div>
          </div>
        </section>
      </main>
      {/* 9. Footer */}
      <MainFooter />
    </>
  );
}
