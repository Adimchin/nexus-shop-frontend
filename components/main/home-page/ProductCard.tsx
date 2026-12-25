import { Heart, ShoppingBag } from "lucide-react";

export type StorefrontProduct = {
  id: string;
  name: string;
  description: string;
  price: number | string;
  discounted_price?: number | string | null;
  stock: number;
  featured: boolean;
  image?: string;
  category?: string;
};

function formatPrice(value: number) {
  return `₦${value.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
}

export function ProductCard({
  product,
  badge,
}: {
  product: StorefrontProduct;
  badge: string;
}) {
  const price = Number(product.price);
  const discountedPrice = Number(product.discounted_price);
  const hasDiscount =
    Number.isFinite(discountedPrice) && discountedPrice > 0 && discountedPrice < price;
  const discountPercent = hasDiscount
    ? Math.round(((price - discountedPrice) / price) * 100)
    : 0;
  const outOfStock = product.stock <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-slate-100 sm:aspect-[4/3]">
        <img
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          src={product.image}
        />
        <span className="absolute left-3 top-3 rounded-full bg-slate-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white">
          {badge}
        </span>
        {hasDiscount && (
          <span className="absolute bottom-3 left-3 rounded-full bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white">
            Save {discountPercent}%
          </span>
        )}
        <button
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-slate-600 shadow-sm transition-colors hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          type="button"
        >
          <Heart size={16} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-4 md:p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {product.category ?? "NexusShop"}
          </p>
          <h3 className="mt-1 text-sm font-semibold leading-snug text-slate-950 transition-colors group-hover:text-indigo-600 sm:text-base">
            {product.name}
          </h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-slate-600 line-clamp-2 sm:block">
            {product.description}
          </p>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-base font-bold text-slate-950 sm:text-lg">
              {formatPrice(hasDiscount ? discountedPrice : price)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-slate-400 line-through">
                {formatPrice(price)}
              </span>
            )}
          </div>
          <p
            className={`mt-1 text-xs font-medium ${
              outOfStock ? "text-red-600" : "text-emerald-600"
            }`}
          >
            {outOfStock
              ? "Out of stock"
              : product.stock <= 8
                ? `Only ${product.stock} left`
                : "In stock"}
          </p>
        </div>

        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          disabled={outOfStock}
          type="button"
        >
          <ShoppingBag size={15} />
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
