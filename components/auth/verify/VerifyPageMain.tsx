import { AuthFooter } from "@/components/auth/AuthFooter";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { VerifyForm } from "@/components/auth/verify/VerifyForm";
import { resendVerificationCode } from "@/lib/authActions";
import  Link  from "next/link";
import { ResendCodeBtn } from "./ResendCodeBtn";

export default async function VerifyEmailPageMain({searchParams}: {searchParams: Promise<{email: string}>}) {
  const params = await searchParams;

  const resendCode = async () => {
    const {error, message} = await resendVerificationCode({email: params.email});

    if(error){
      console.log(error);
      return
    }

    alert('Check your email for new verification code');
  }

  return (
    <>
      {/* Top Navigation / Header */}
      <AuthHeader />
      {/* Main Sign-up Card Area */}
      <main className="w-full flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="flex flex-col w-full items-center">
          <div className="max-w-min w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                Verify your email
              </h1>
              <p className="text-sm text-slate-500 leading-relaxed mb-8">
                We&rsquo;ve sent a 6-digit verification code to {params.email && (
                  <span className="font-medium text-slate-700">
                    {params.email}
                  </span>
                )}. Enter the code below to confirm your account.
              </p>
            </div>
          <VerifyForm email={params.email}/>
            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col items-center gap-4 text-sm">
              <p className="text-slate-500">
                Didn&rsquo;t receive the email?
                <ResendCodeBtn email={params.email}/>
              </p>
              <Link
                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 font-medium transition duration-150"
                href="/auth/login"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                 <span>Back to Sign in</span>
              </Link>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
            <svg
              className="w-3.5 h-3.5 text-slate-400"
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
            <span>SOC-2 Certified • 256-bit Encryption</span>
          </div>
        </div>
      </main>
      {/* Footer */}
      <AuthFooter />
    </>
  );
}
