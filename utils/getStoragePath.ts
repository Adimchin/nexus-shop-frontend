export function getStoragePath(imageUrl: string) {
  const url = new URL(imageUrl);
  const path = url.pathname;

  return decodeURIComponent(
    path.split("/products/")[1]
  );
}