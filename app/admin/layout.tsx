import { Header } from "@/components/admin/Header";
import { SideNav } from "@/components/admin/SideNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <SideNav />
      {children}
    </div>
  );
}
