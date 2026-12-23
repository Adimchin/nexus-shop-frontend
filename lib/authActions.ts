"use server";

import {
  loginService,
  resendVerificationService,
  signUpService,
  verifyEmailCodeService,
} from "@/services/nexushop/authServices";
import { revalidatePath } from "next/cache";

import { cookies } from "next/headers";

const createUser = async (formData: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  const { error, message, data } = await signUpService(formData);

  if (error) {
    return { error };
  }

  return { status: "success", message, data };
};

const resendVerificationCode = async (userDetails: { email: string }) => {
  const { error, message, data } = await resendVerificationService(userDetails);

  if (error) {
    return { error };
  }

  return { status: "success", message, data };
};

const verifyCode = async (verificationData: {
  email: string;
  code: string;
}) => {
  const { error, message, data } =
    await verifyEmailCodeService(verificationData);

  if (error) {
    return { error };
  }

  return { status: "success", message, data };
};

const login = async (loginData: {
  email: string;
  password: string;
  remember?: boolean;
}) => {
  const res = await loginService(loginData);
  let parsedRes;

  if ("json" in res) {
    parsedRes = await res.json();
  }

  const { error, message, data, token, remember } = parsedRes;

  // Only set the cookie after a successful login. Setting it first would
  // store an undefined/empty token when the credentials are wrong.
  if (error || !token) {
    return { error: error ?? { message: "login failed" } };
  }

  const cookieStore = await cookies();

  cookieStore.set("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: remember ? 30 * 24 * 60 * 60 : 24 * 60 * 60,
  });

  return { status: "success", message, data };
};

const logout = async () => {
  try {
    const cookieStore = await cookies();

    cookieStore.set("jwt", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
    });

    const message = "logout successful";

    revalidatePath('/');

    return { status: "success", message };
  } catch (err) {
    if (err instanceof Error) {
      return { error: { message: err.message } };
    }
    return { error: { message: 'error while logging out' } };
  }
};

export { createUser, resendVerificationCode, verifyCode, login , logout};
