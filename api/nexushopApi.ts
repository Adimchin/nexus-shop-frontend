const nexusShopBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

if (!nexusShopBaseUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is not set");
}

export default nexusShopBaseUrl;