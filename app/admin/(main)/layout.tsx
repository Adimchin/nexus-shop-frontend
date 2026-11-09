import { Header } from "@/components/admin/Header";
import { SideNav } from "@/components/admin/SideNav";
import {Suspense} from "react";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
