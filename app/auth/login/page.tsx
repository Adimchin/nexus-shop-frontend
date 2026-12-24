'use client'

import { AuthHeader } from "@/components/auth/AuthHeader";
import { LoginForm } from "@/components/auth/login/LoginForm";
import { AuthFooter } from "../../../components/auth/AuthFooter";
import { useState } from "react";
import Link from "next/link";

export default function LoginInPage() {
  
  return (
    <>
      {/* Header*/}
      <AuthHeader />
      {/* Main Content*/}
      <main className="w-full flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Card Container*/}
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8 sm:p-10 transition-all">
            {/* Brand & Header*/}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-200 mb-4">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Welcome back
              </h1>
              <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                Sign in to access your inventory management console
              </p>
            </div>
            {/* Login Form*/}
           <LoginForm />
            {/* Bottom Footnote / Signup Link*/}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Don&apos;t have an account?
                <Link
                  className="font-semibold text-indigo-600 hover:text-indigo-500 hover:underline transition-colors ml-1"
                  href="/auth/signup"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
          {/* Security Micro-Badge*/}
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              SOC2 Type II Certified
            </span>
            <span className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              256-bit TLS Encryption
            </span>
          </div>
        </div>
      </main>
      {/* Footer*/}
      <AuthFooter />
    </>
  );
}
