import type { Product } from "@/components/shared/ProductCard";

// The price a shopper actually pays: the discounted price when there
// is one and it is lower, otherwise the normal price.
export function getEffectivePrice(product: Product): number {
  const price = Number(product.price);
  const discountedPrice = Number(product.discounted_price);

  if (product.discounted_price && discountedPrice < price) {
    return discountedPrice;
  }

  return price;
}
