"use client";

import { useState } from "react";
import { VerifyInputs } from "./VerifyInputs";
import { verifyCode } from "@/lib/authActions";
import { useRouter } from "next/navigation";

export function VerifyForm({ email }: { email: string }) {
  const [values, setValues] = useState(["", "", "", "", "", "", ""]);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const code = values.join("");

    setLoading(true);
    const { error } = await verifyCode({ email, code });
    setLoading(false);
    if (error) {
      alert(error.message);
      return;
    }

    router.push("/auth/login");
    alert('Verification successful please sign in')
  };

  return (
    <>
      <form className="space-y-6">
        <div>
          <label className="sr-only" id="otp-1">
            Verification code
          </label>
          <VerifyInputs values={values} setValues={setValues} />
        </div>
      </form>
      <button
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-150 mt-6 flex justify-center"
        onClick={submit}
      >
        {loading ? (
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
              ) : (
                "Verify email"
              )}

      </button>
    </>
  );
}
