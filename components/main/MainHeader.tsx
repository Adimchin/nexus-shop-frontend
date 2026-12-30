"use client";

import { useState } from "react";
import {
  Zap,
  ShoppingCart,
  Heart,
  UserRound,
  Search,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import Link from "next/link";
import { logout } from "@/lib/authActions";
import { usePathname, useRouter } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Deals", href: "/deals" },
];


export function MainHeader({
  user,
  isAdmin,
}: {
  user:
    | {
        name: string;
        email: string;
        id: string;
      }
    | undefined;
  isAdmin: boolean;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // A link is active on its own page, and on pages under it
  // (for example /categories/123 still highlights Categories).
  // Home is exact-match only, since every page starts with "/".
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const logoutHandler = async () => {
   const {error} = await logout();
   if(error){
    alert('could not log out at this moment');
    return;
   };
   router.push('/auth/login');

  }

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 w-full z-50 border-b border-slate-200/80">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8 h-16 gap-4">
        {/* Left: Brand Logo & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-indigo-600 hover:bg-slate-100 transition-colors duration-200"
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link className="flex items-center gap-2.5 shrink-0" href="/">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950 text-white shadow-sm">
              <Zap size={17} className="text-indigo-400" />
            </span>
            <span className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight">
              NexusShop
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              className={
                isActive(link.href)
                  ? "text-sm font-semibold text-indigo-600 bg-indigo-50/80 px-3 py-1.5 rounded-lg transition-colors duration-200"
                  : "text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors duration-200"
              }
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Search Bar & Trailing Icon Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="hidden lg:flex items-center relative w-56 xl:w-72">
            <Search
              size={16}
              className="absolute left-3.5 text-slate-400 pointer-events-none"
            />
            <input
              aria-label="Search for products"
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all duration-200"
              placeholder="Search gear, audio, laptops..."
              type="search"
            />
          </div>

          {user ? (
            <>
          <Link
            aria-label="Wishlist"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors duration-200"
            href="/wishlist"
          >
            <Heart size={18} />
          </Link>
          <Link
            aria-label="Shopping Cart"
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors duration-200"
            href="/cart"
          >
            <ShoppingCart size={18} />
          </Link>

            <div
              aria-label="Account"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors duration-200 cursor-pointer relative group"
            >
              <UserRound size={18} />
              <div className="hidden flex-col bg-white py-2 px-2 absolute top-11 right-0 group-hover:flex shadow-md rounded-lg border border-slate-200 min-w-44">
                {isAdmin && (
                  <Link
                    href="/admin/dashboard"
                    className="flex items-center gap-3 px-3 py-2 rounded-md text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  >
                    <LayoutDashboard size={16} />
                    <span className="text-sm">Admin Dashboard</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logoutHandler}
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-left text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                >
                  <LogOut size={16} />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            </div>
            </>
          ) : (
            <>
              <Link
                className="hidden sm:block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                href="/auth/login"
              >
                Sign in
              </Link>
              <Link
                className="bg-indigo-600 text-white font-semibold text-xs sm:text-sm px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-md sm:rounded-lg hover:bg-indigo-500 transition-colors whitespace-nowrap"
                href="/auth/signup"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Search & Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4"
          id="mobile-menu"
        >
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              aria-label="Search for products"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-600"
              placeholder="Search gear, audio, laptops..."
              type="search"
            />
          </div>
          <nav className="flex flex-col space-y-1">
            {isAdmin && (
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-950 text-sm font-medium flex items-center gap-2"
              >
                <LayoutDashboard size={16} />
                Admin Dashboard
              </Link>
            )}
            {navLinks.map((link) => (
              <Link
                key={link.label}
                onClick={() => setMobileMenuOpen(false)}
                className={
                  isActive(link.href)
                    ? "px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold"
                    : "px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-950 text-sm font-medium"
                }
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {user ? (
            <div className="border-t border-slate-200 pt-4 space-y-1">
              <div className="px-3 pb-2">
                <p className="text-sm font-semibold text-slate-950">{user.name}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-950 text-sm font-medium flex items-center gap-2"
              >
                <Heart size={16} />
                Wishlist
              </Link>
              <Link
                href="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-950 text-sm font-medium flex items-center gap-2"
              >
                <ShoppingCart size={16} />
                Cart
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logoutHandler();
                }}
                className="w-full px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 text-sm font-medium flex items-center gap-2 text-left"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <div className="border-t border-slate-200 pt-4 grid grid-cols-2 gap-3">
              <Link
                href="/auth/login"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg border border-slate-200 text-slate-900 text-sm font-semibold text-center hover:bg-slate-50 transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold text-center hover:bg-indigo-500 transition-colors"
              >
                Create account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
