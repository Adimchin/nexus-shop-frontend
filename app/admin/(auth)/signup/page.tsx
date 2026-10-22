"use client";
import { SignUpHeader } from "@/components/admin/signup/signUpHeader";
import { SignUpForm } from "@/components/admin/signup/signUpForm";

export default function SignupPage() {
  return (
    <>
      {/* Top Navigation / Header */}
      <SignUpHeader />
      {/* Main Sign-up Card Area */}
      <main className="w-full flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md mx-auto">
          {/* Card Container */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 sm:p-10 relative overflow-hidden">
            {/* Brand accent line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600"></div>
            {/* Header Content */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 mb-4 shadow-sm border border-indigo-100">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Create your admin account
              </h1>
            </div>
            {/* Sign Up Form */}
            <SignUpForm />
            {/* Divider & Sign-in Link */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-600">
                Already have an account?
                <a
                  className="font-semibold text-indigo-600 hover:text-indigo-700 ml-1 transition-colors"
                  href="#"
                >
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="w-full py-6 px-4 text-center text-slate-500 text-xs">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
          <p>© 2025 Inventory Pro Inc. All rights reserved.</p>
          <span className="hidden sm:inline opacity-40">•</span>
          <div className="flex items-center gap-4">
            <a className="hover:text-slate-800 transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-slate-800 transition-colors" href="#">
              Terms of Service
            </a>
            <a className="hover:text-slate-800 transition-colors" href="#">
              Help Center
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
