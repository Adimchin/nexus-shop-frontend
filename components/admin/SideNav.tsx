import { LayoutDashboard, UserRound } from "lucide-react";
import { PackageSearch } from "lucide-react";
import { ChartBarStacked } from "lucide-react";
import { Settings } from "lucide-react";
import { Image } from "lucide-react";
import Link from "next/link";

export function SideNav({user}: {user: {
  name: string
}}) {
  return (
    <nav className="fixed top-0 left-0 h-screen border-r-2 border-[#EEF0FF]/80 w-[220px] z-10 bg-slate-50 hidden py-6 px-4 sm:flex flex-col">
      <div className="flex flex-col grow">
        <section className="mb-10">
          <p className="text-xl font-bold">Admin Console</p>
          <p className="text-sm text-[#6F778E]/80 font-semibold">Enterprise Management</p>
        </section>

        <section className="text-[#6F778E]/80 text-sm grow ">
          <Link href={'/admin/dashboard'} className="flex p-3 items-center gap-4 rounded-md hover:bg-[#E1E0FF]/30">
            <LayoutDashboard />
            <p>Dashboard</p>
          </Link>

           <Link href={'/admin/products'} className="flex p-3 items-center gap-4 rounded-md hover:bg-[#E1E0FF]/30">
            <PackageSearch />
            <p>Product</p>
          </Link>

           <Link href={'/admin/categories'} className="flex p-3 items-center gap-4 rounded-md hover:bg-[#E1E0FF]/30">
            <ChartBarStacked />
            <p>Categories</p>
          </Link>
        </section>

        <section className="text-[#6F778E]/80 text-sm">
         <Link href={'/admin/setting'} className="flex p-3 mb-3 items-center gap-4 rounded-md hover:bg-[#E1E0FF]/30">
            <Settings />
            <p>Settings</p>
          </Link>
          <div className="h-px bg-[#6F778E]/20 mb-5"></div>
          <div className="flex items-center gap-4">
            <UserRound size={22}/>
            <p className="flex flex-col">
              <span className="text-black text-sm capitalize">{user.name}</span>
              <span className="text-sm text-[#6F778E]/80 font-semibold">System Admin</span>
            </p>
          </div>
        </section>
      </div>
    </nav>
  );
}
