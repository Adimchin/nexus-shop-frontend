// Backend base URL. Set NEXT_PUBLIC_API_URL in .env.local / your host's
// env settings when deploying; falls back to the local backend in dev.
const nexusShopBaseUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001";

export default nexusShopBaseUrl;
