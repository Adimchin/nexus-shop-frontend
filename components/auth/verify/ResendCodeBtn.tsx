'use client'

import { resendVerificationCode } from "@/lib/authActions";


export function ResendCodeBtn({email} : {
  email: string
}) {

    const resendCode = async () => {
    const {error, message} = await resendVerificationCode({email});

    if(error){
      console.log(error);
      return
    }

    alert('Check your email for new verification code');
  }

  return (
    <button
      className="font-medium text-indigo-600 hover:text-indigo-700 transition duration-150"
      onClick={resendCode}
    >
      Resend code
    </button>
  );
}
