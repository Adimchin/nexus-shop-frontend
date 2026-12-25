import {
  getProducts,
  getRecentProductsService,
} from "@/services/nexushop/productServices";
import { ProductCard, type StorefrontProduct } from "./ProductCard";

export async function HomeProducts({ type }: { type?: string }) {
  const parsedRes =
    type === "featured"
      ? await getProducts({ featured: true }, 0, 8)
      : await getRecentProductsService(0, 12);

  if (parsedRes.error) {
    console.error(parsedRes.error.message);
    throw new Error("error occured while loading page");
  }

  const products = (parsedRes.data ?? []) as StorefrontProduct[];

  return (
    <>
      {products.map((product) => (
        <ProductCard
          badge={type === "featured" ? "Featured" : "New"}
          key={product.id ?? product.name}
          product={product}
        />
      ))}
    </>
  );
}
