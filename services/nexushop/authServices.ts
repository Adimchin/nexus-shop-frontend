import nexusShopBaseUrl from "@/api/nexushopApi";

const signUpService = async (formData: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/auth/signup`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(formData),
    });
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while registering user");
    return {
      error: {
        message: "An unknown error occurred while registering user",
      },
    };
  }
};

const resendVerificationService = async (userDetails: {
  email: string;
}) => {

  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/auth/resend`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(userDetails),
    });
    const parsedRes = await res.json();

  
    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while resending verification code");
    return {
      error: {
        message: "An unknown error occurred while resending verification code",
      },
    };
  }
};


const verifyEmailCodeService = async (verificationData: {
  email: string, code: string
}) => {

  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/auth/verify`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(verificationData),
    });
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while registering user");
    return {
      error: {
        message: "An unknown error occurred while registering user",
      },
    };
  }
};

const loginService = async (loginData: {
  email: string, password: string, remember?: boolean
}) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/auth/login`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(loginData),
    });

    return res;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while logging in");
    return {
      error: {
        message: "An unknown error occurred while logging in",
      },
    };
  }
};

const verifyAdminService = async (token?: string) => {
  
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/auth/user/admin`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const parsedRes = await res.json();

    if (!res.ok && !parsedRes.error) {
      return {
        error: {
          message: parsedRes.message || "Unauthorized",
        },
      };
    }

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while verifying admin access");
    return {
      error: {
        message: "An unknown error occurred while verifying admin access",
      },
    };
  }
};

export {signUpService, resendVerificationService, verifyEmailCodeService, loginService, verifyAdminService}