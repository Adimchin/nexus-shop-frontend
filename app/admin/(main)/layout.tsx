import { cookies } from "next/headers";
import { Header } from "@/components/admin/Header";
import { SideNav } from "@/components/admin/SideNav";
import { verifyAdminService } from "@/services/nexushop/authServices";
import { Suspense } from "react";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = (await cookies()).get("jwt")?.value;
  const { error } = await verifyAdminService(token);

  console.log(token);

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div>
      <Header />
      <SideNav />
      <Suspense fallback={<div>Loading...</div>}>
        {children}
      </Suspense>
    </div>
  );
}
