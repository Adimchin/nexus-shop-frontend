import type { Product } from "@/components/shared/ProductCard";

export function getEffectivePrice(product: Product): number {
  const price = Number(product.price);
  const discountedPrice = Number(product.discounted_price);

  if (product.discounted_price && discountedPrice < price) {
    return discountedPrice;
  }

  return price;
}
