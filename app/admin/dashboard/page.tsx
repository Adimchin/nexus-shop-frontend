import { DashboardCards } from "@/components/admin/dashboard/DashboardCards";
import { PackageSearch } from "lucide-react";

export default function AdminDashboard() {

  return (
    <main className="mx-5 sm:ml-62.5 mt-25">
      <section  className="mb-7">
        <p className="text-4xl text-black/90 font-bold">Good morning, Admin</p>
        <p className="font-sm text-[#6F778E]/80">Here&apos;s what&apos;s happening with your inventory today.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2">
       <DashboardCards />
      </section>
    </main>
  );
} 