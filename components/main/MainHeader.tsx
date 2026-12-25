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
} from "lucide-react";
import Link from "next/link";
import { logout } from "@/lib/authActions";
import { useRouter } from "next/navigation";

const navLinks = [
  { label: "Home", href: "#", active: true },
  { label: "Shop", href: "#featured", active: false },
  { label: "Categories", href: "#categories", active: false },
  { label: "Deals", href: "#deals", active: false },
];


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
          <a className="flex items-center gap-2.5 shrink-0" href="#">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950 text-white shadow-sm">
              <Zap size={17} className="text-indigo-400" />
            </span>
            <span className="text-xl font-bold text-slate-950 tracking-tight">
              NexusShop
            </span>
          </a>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              className={
                link.active
                  ? "text-sm font-semibold text-indigo-600 bg-indigo-50/80 px-3 py-1.5 rounded-lg transition-colors duration-200"
                  : "text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors duration-200"
              }
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Search Bar & Trailing Icon Actions */}
        {user ? (
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <div className="hidden lg:flex items-center relative w-64 xl:w-72">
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
            <div
              aria-label="Account"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors duration-200 cursor-pointer relative group"
              
            >
              <UserRound size={18} />
              <div className="hidden items-center gap-3 bg-white py-3 px-3 absolute -bottom-11 left-0 group-hover:flex" onClick={logoutHandler}>
                <LogOut size={16}/>
                <span className="text-sm">Logout</span>
              </div>
            </div>
            <button
              aria-label="Wishlist"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors duration-200"
              type="button"
            >
              <Heart size={18} />
            </button>
            <button
              aria-label="Shopping Cart"
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors duration-200"
              type="button"
            >
              <ShoppingCart size={18} />
              <span
                className="absolute top-0.5 right-0.5 min-w-4 h-4 px-1 rounded-full bg-indigo-600 text-white text-[10px] font-semibold flex items-center justify-center leading-none"
                id="cart-count"
              >
                2
              </span>
            </button>
          </div>
        ) : (
          <Link href={"/auth/login"}>
            <div className="flex gap-1.5 sm:gap-2.5">
              <span className="bg-blue-600 text-white font-semibold text-sm px-3 py-2 rounded-md">
                Login / Signup
              </span>
            </div>
          </Link>
        )}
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
            {navLinks.map((link) => (
              <a
                key={link.label}
                onClick={() => setMobileMenuOpen(false)}
                className={
                  link.active
                    ? "px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold"
                    : "px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-950 text-sm font-medium"
                }
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
