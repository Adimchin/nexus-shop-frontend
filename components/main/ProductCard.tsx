import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

export interface Product {
  id: string;
  name: string;
  description: string;
  category_id: string;
  price: number | string;
  stock: number;
  published: boolean;
  featured: boolean;
  image: string | undefined;
  discounted_price?: number | string | null;
  category?: string;
  created_at?: string;
}

interface ProductCardProp {
  product: Product;
  type?: "featured" | "recent";
}

export function ProductCard({ product, type }: ProductCardProp) {
  const price = Number(product.price);
  const discountedPrice = Number(product.discounted_price);
  const hasDiscount =
    Boolean(product.discounted_price) && discountedPrice < price;
  const discountPercent = hasDiscount
    ? Math.round(((price - discountedPrice) / price) * 100)
    : 0;

  const isNew = product.created_at
    ? Date.now() - new Date(product.created_at).getTime() <=
      30 * 24 * 60 * 60 * 1000
    : false;

  // Homepage sections pass `type` to force their label. Everywhere else
  // (the shop page) the label is decided from the product itself:
  // discount first, then featured, then new.
  const label =
    type === "featured"
      ? "Featured"
      : type === "recent"
        ? "New"
        : hasDiscount
          ? `-${discountPercent}%`
          : product.featured
            ? "Featured"
            : isNew
              ? "New"
              : null;

  const labelClassName =
    label === "New" || (label && label.startsWith("-"))
      ? "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-semibold tracking-wide"
      : "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/90 text-white text-[11px] font-semibold tracking-wide";

  return (
    <article className="group h-full bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <div className="relative bg-slate-100 aspect-square sm:aspect-[4/3] overflow-hidden">
        <Link aria-label={`View ${product.name}`} href={`/products/${product.id}`}>
          <img
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            src={product.image}
          />
        </Link>

        {label && <span className={labelClassName}>{label}</span>}

        <Link
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-colors shadow-sm"
          href="/wishlist"
        >
          <Heart size={16} />
        </Link>
      </div>

      <div className="p-4 md:p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {product.category}
          </p>
          <h3 className="text-sm sm:text-base font-semibold text-slate-950 mt-1 leading-snug group-hover:text-indigo-600 transition-colors">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="hidden sm:block text-sm text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-3">
            <span className="text-base sm:text-lg font-bold text-slate-950">
              ₦
              {(hasDiscount ? discountedPrice : price).toLocaleString("en-NG", {
                maximumFractionDigits: 0,
              })}
            </span>
            {hasDiscount && (
              <span className="text-sm text-slate-400 line-through">
                ₦{price.toLocaleString("en-NG", { maximumFractionDigits: 0 })}
              </span>
            )}
          </div>
          <p
            className={`text-xs font-medium mt-1 ${
              product.stock <= 0 ? "text-red-600" : "text-emerald-600"
            }`}
          >
            {product.stock <= 0
              ? "Out of stock"
              : product.stock <= 8
                ? `Only ${product.stock} left`
                : "In stock"}
          </p>
        </div>

        <button
          className="w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600 transition-colors duration-200 inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          disabled={product.stock <= 0}
          type="button"
        >
          <ShoppingBag size={15} />
          {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
