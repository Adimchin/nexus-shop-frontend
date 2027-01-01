import { cookies } from "next/headers";
import { Header } from "@/components/admin/Header";
import { SideNav } from "@/components/admin/SideNav";
import { verifyAdminService } from "@/services/nexushop/authServices";
import { Suspense } from "react";
import { redirect } from "next/navigation";

async function AdminShell({ children }: { children: React.ReactNode }) {
  const token = (await cookies()).get("jwt")?.value;
  const { error, data } = await verifyAdminService(token);

  if (error) {
    redirect("/auth/login");
  }

  return (
    <div>
      <Header/>
      <SideNav user={data}/>
      {children}
    </div>
  );
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
