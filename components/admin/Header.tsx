"use client";

import { useState } from "react";
import {
  Bell,
  Search,
  Menu,
  X,
  LayoutDashboard,
  PackageSearch,
  ChartBarStacked,
  Settings,
} from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Product", href: "/admin/products", icon: PackageSearch },
  { label: "Categories", href: "/admin/categories", icon: ChartBarStacked },
  { label: "Settings", href: "/admin/setting", icon: Settings },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-slate-50 backdrop-blur-md shadow-sm px-7 py-4 text-white z-20 fixed w-full right-0 top-0 flex items-center md:pl-62.5">
        <section className="grow flex items-center gap-4">
          <button
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="sm:hidden inline-flex items-center justify-center p-1 rounded-md text-[#6F778E] hover:bg-[#E1E0FF]/30 transition-colors"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <p className="text-[#6366F1] font-bold text-xl">Inventory Pro</p>
        </section>
        <section className="flex items-center gap-6">
          <div className="w-50 hidden border rounded-full border-[#6F778E]/20 items-center gap-2 px-3 py-2 bg-[#F2EFFF] font-semibold md:flex">
            <Search size={14} className="text-[#6F778E]" />
            <input
              type="text"
              placeholder="Search Inventory"
              className="w-full text-black text-sm font-medium focus:outline-0"
            ></input>
          </div>
          <Bell size={21} className="text-[#6F778E]" strokeWidth={2} />
          <Search
            size={21}
            className="text-[#6F778E] md:hidden"
            strokeWidth={2}
          />
        </section>
      </header>

      {mobileMenuOpen && (
        <nav
          aria-label="Admin Navigation"
          className="sm:hidden fixed left-0 top-16 z-20 w-56 border-r-2 border-b-2 border-[#EEF0FF]/80 bg-slate-50 px-4 py-4 shadow-md"
        >
          <p className="text-lg font-bold text-black">Admin Console</p>
          <p className="text-sm text-[#6F778E]/80 font-semibold mb-4">
            Enterprise Management
          </p>
          <div className="text-[#6F778E]/80 text-sm">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex p-3 items-center gap-4 rounded-md hover:bg-[#E1E0FF]/30"
                >
                  <Icon />
                  <p>{link.label}</p>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
