import { Suspense } from "react";
import { cookies } from "next/headers";
import { MainHeader } from "@/components/main/MainHeader";
import { MainFooter } from "@/components/main/MainFooter";
import { getUserService } from "@/services/nexushop/userServices";
import { verifyAdminService } from "@/services/nexushop/authServices";

// Server component: reads the jwt cookie, verifies the user and
// whether they are an admin, then hands the result to the client
// MainHeader as props. Wrapped in Suspense below because reading
// cookies is dynamic data.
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

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<MainHeader user={undefined} isAdmin={false} />}>
        <HeaderWithUser />
      </Suspense>

      {children}

      <MainFooter />
    </>
  );
}
