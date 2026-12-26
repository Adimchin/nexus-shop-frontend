export function getStoragePath(imageUrl: string, bucket: string = "products") {
  const url = new URL(imageUrl);
  const path = url.pathname;

  return decodeURIComponent(
    path.split(`/${bucket}/`)[1]
  );
}
