"use client";
import { signUpSchema } from "@/lib/zod/admin-auth-schemas";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpBasicDetails } from "@/components/auth/signup/signUpBasicDetails";
import { TermsAndAgreement } from "./TermsAndAgreement";

import { PasswordField } from "./PasswordField";
import { useState } from "react";
import { createUser } from "@/lib/authActions";
import { DisplayModal } from "../../shared/DisplayModal";
import { useRouter } from "next/navigation";

type Status = string | null | undefined;
export function SignUpForm() {
  const [checkedTerms, setCheckedTerms] = useState(false);

  const [loading, setLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState<Status>(null);

  const router = useRouter();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({ resolver: zodResolver(signUpSchema) });

  const submitForm = async (data: {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    if (!checkedTerms) {
      alert("Please agree to the terms and conditions.");
      return;
    }
    setLoading(true);

    const { error, message, data: userData } = await createUser(data);

    setLoading(false);

    if (error) {
      setStatusMessage(error.message);
      return;
    }

    setStatusMessage(message);
    router.push("/auth/verify?email=" + encodeURIComponent(data.email));

  };
  return (
    <>
      {statusMessage && (
        <DisplayModal setStatus={setStatusMessage} message={statusMessage} />
      )}
      <form className="space-y-5" onSubmit={handleSubmit(submitForm)}>
        <SignUpBasicDetails register={register} errors={errors} />
        {/* Password Field */}
        <PasswordField type="PASSWORD" register={register} errors={errors} />
        {/* Confirm Password Field */}
        <PasswordField
          type="CONFIRM PASSWORD"
          register={register}
          errors={errors}
        />
        <TermsAndAgreement setCheckedTerms={setCheckedTerms} />
        {/* Submit Button */}
        <button
          className="w-full mt-2 py-3 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium text-sm shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
          type="submit"
        >
          {loading ? (
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
          ) : (
            <>
              <span>Create account</span>
              <svg
                className="w-4 h-4"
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
    </>
  );
}
