"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/zod/admin-auth-schemas";
import { login } from "@/lib/authActions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  
    const showPasswordHandler = () => {
      setShowPassword(!showPassword);
    }
  

  const loginHandler = async (data: {
    email: string;
    password: string;
    remember?: boolean;
  }) => {
    setLoading(true);
    const { error } = await login(data);

    setLoading(false);
    if (error) {
      alert(error.message);
      return;
    }

    router.push("/");
  };

  return (
    <form
      onSubmit={handleSubmit(loginHandler)}
      className="space-y-5"
      method="POST"
    >
      {/* Email Input Field*/}
      <div>
        <label
          className="block text-sm font-medium text-slate-700 mb-1.5"
          id="email"
        >
          Work Email
        </label>
        <div className="relative rounded-lg shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
          <input
            autoComplete="email"
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors"
            id="email"
            {...register("email")}
            placeholder="alex@company.com"
            required
            type="email"
          />
        </div>
        <p className="text-red-500 text-xs mt-2">{errors.email?.message}</p>
      </div>
      {/* Password Input Field*/}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            className="block text-sm font-medium text-slate-700"
            id="password"
          >
            Password
          </label>
          <a
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
            href="#"
          >
            Forgot password?
          </a>
        </div>
        <div className="relative rounded-lg shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg
              className="w-5 h-5"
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
          </div>
          <input
            autoComplete="current-password"
            className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors"
            id="password"
            {...register("password")}
            placeholder="••••••••"
            required
            type={showPassword ? 'text' : 'password'}
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer" onClick={showPasswordHandler}>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
        </div>
        <p className="text-red-500 text-xs mt-2">{errors.password?.message}</p>
      </div>

      {/* Remember Me Checkbox*/}
      <div className="flex items-center">
        <input
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0 cursor-pointer"
          id="rememberMe"
          type="checkbox"
          {...register("remember")}
        />
        <label
          className="ml-2.5 block text-sm text-slate-600 cursor-pointer select-none"
          id="rememberMe"
        >
          Remember this device for 30 days
        </label>
      </div>
      {/* Submit Button*/}
      <button
        className="group w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium text-sm shadow-sm hover:shadow transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        type="submit"
      >
        {loading ? (
          <div className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
        ) : (
          <>
            <span>Sign in</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M14 5l7 7m0 0l-7 7m7-7H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
