import {
  getProducts,
  getRecentProductsService,
} from "@/services/nexushop/productServices";
import { ProductCard, type StorefrontProduct } from "./ProductCard";

type HomeProductsProps = {
  type?: "featured" | "recent";
  category?: string;
  search?: string;
};

export async function HomeProducts({
  type = "recent",
  category,
  search,
}: HomeProductsProps) {
  const isFiltered = Boolean(category || search);

  const parsedRes =
    type === "featured"
      ? await getProducts(
          {
            categories: category ?? "All",
            search: search ?? "",
            // A category/search visit should show matching products, not only
            // the small featured subset.
            featured: !isFiltered,
          },
          0,
          8,
        )
      : await getRecentProductsService(0, 12);

  if (parsedRes.error) {
    return (
      <div className="col-span-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
        <p className="font-semibold text-slate-900">Products could not load</p>
        <p className="mt-1 text-sm text-slate-600">
          The store may be waking up. Refresh in a few seconds.
        </p>
      </div>
    );
  }

  const allProducts = (parsedRes.data ?? []) as StorefrontProduct[];

  // Featured already has its own section above, so "Just Arrived" shows the
  // newest products that are not repeating that row.
  const products =
    type === "recent"
      ? allProducts.filter((product) => !product.featured).slice(0, 4)
      : allProducts.slice(0, 8);

  if (products.length === 0) {
    return (
      <div className="col-span-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
        <p className="font-semibold text-slate-900">No products found</p>
        <p className="mt-1 text-sm text-slate-600">
          Try another search or browse a different department.
        </p>
        <a
          className="mt-4 inline-flex rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600"
          href="/#featured"
        >
          View all featured products
        </a>
      </div>
    );
  }

  return (
    <>
      {products.map((product) => (
        <ProductCard
          badge={type === "featured" && !isFiltered ? "Featured" : "New"}
          key={product.id ?? product.name}
          product={product}
        />
      ))}
    </>
  );
}
