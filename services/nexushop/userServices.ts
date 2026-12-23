import nexusShopBaseUrl from "@/api/nexushopApi";

const getUserService = async (token: string) => {
   try {
  const res = await fetch(`${nexusShopBaseUrl}/api/v1/auth/user`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
 
    const parsedRes = await res.json();

    console.log(parsedRes);
    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while adding the product.");
    return {
      error: { message: "An unknown error occurred while adding the product." },
    };
  }
};

export { getUserService };
