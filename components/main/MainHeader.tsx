"use client";

import { useState } from "react";
import {
  Zap,
  ShoppingCart,
  UserRound,
  Search,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { logout } from "@/lib/authActions";
import { useRouter } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/#featured" },
  { label: "Categories", href: "/#categories" },
  { label: "Deals", href: "/#deals" },
];

function SearchBox({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? "relative" : "relative hidden w-56 lg:block xl:w-72"}>
      <Search
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        aria-label="Search for products"
        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600/15"
        placeholder="Search gear, audio, laptops..."
        type="search"
      />
    </div>
  );
}

export function MainHeader({
  user,
}: {
  user:
    | {
        name: string;
        email: string;
        id: string;
      }
    | undefined;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const logoutHandler = async () => {
    const { error } = await logout();
    if (error) {
      alert("could not log out at this moment");
      return;
    }
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex items-center gap-3">
          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-indigo-600 md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            type="button"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link className="flex shrink-0 items-center gap-2.5" href="/">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white shadow-sm">
              <Zap size={17} className="text-indigo-400" />
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-950">
              NexusShop
            </span>
          </Link>
        </div>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <SearchBox />

          <button
            aria-label="Shopping Cart"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            type="button"
          >
            <ShoppingCart size={18} />
          </button>

          {user ? (
            <div
              aria-label="Account"
              className="group relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-950"
            >
              <UserRound size={18} />
              <div
                className="absolute -bottom-11 right-0 hidden items-center gap-3 bg-white px-3 py-3 shadow-md group-hover:flex"
                onClick={logoutHandler}
              >
                <LogOut size={16} />
                <span className="text-sm">Logout</span>
              </div>
            </div>
          ) : (
            <>
              <Link
                className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 sm:block"
                href="/auth/login"
              >
                Sign in
              </Link>
              <Link
                className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                href="/auth/signup"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="space-y-4 border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <SearchBox mobile />
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                href={link.href}
                key={link.label}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {!user && (
              <Link
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 sm:hidden"
                href="/auth/login"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign in
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
