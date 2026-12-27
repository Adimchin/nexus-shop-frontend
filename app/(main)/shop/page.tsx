import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { MainHeader } from "@/components/main/MainHeader";
import { MainFooter } from "@/components/main/MainFooter";
import { ShopClient } from "@/components/main/shop/ShopClient";
import { mockProducts } from "@/components/main/shop/mockProducts";
import { getUserService } from "@/services/nexushop/userServices";
import { verifyAdminService } from "@/services/nexushop/authServices";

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

async function ShopContent() {
  // ProductCard compares created_at against the current date for its
  // "New" label, so this renders per request, not at build time.
  await connection();

  // Integration point: swap mockProducts for the real
  // getProducts response when wiring the API.
  return <ShopClient products={mockProducts} />;
}

export default function ShopPage() {
  return (
    <>
      <Suspense fallback={<MainHeader user={undefined} isAdmin={false} />}>
        <HeaderWithUser />
      </Suspense>

      <main className="bg-white">
        <Suspense fallback={null}>
          <ShopContent />
        </Suspense>
      </main>

      <MainFooter />
    </>
  );
}
