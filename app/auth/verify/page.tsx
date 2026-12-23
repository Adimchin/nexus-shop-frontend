import VerifyEmailPageMain from "@/components/auth/verify/VerifyPageMain";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { Suspense } from "react";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email: string }>;
}) {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><LoadingSpinner size={12} /></div>}>
      <VerifyEmailPageMain searchParams={searchParams} />
    </Suspense>
  );
}
