import {
  getProducts,
  getRecentProductsService,
} from "@/services/nexushop/productServices";
import { Heart, ShoppingBag } from "lucide-react";

export async function HomeProducts({ type }: { type?: string }) {
  
  let productsData;
  let error;

  if (type === "featured") {
    const parsedRes = await getProducts({ featured: true }, 0, 8);
    productsData = parsedRes.data;
    error = parsedRes.error;
  } else {
    const parsedRes = await getRecentProductsService(0, 12);
    productsData = parsedRes.data;
    error = parsedRes.error;
}

  if(error){
    console.error(error.message)
    throw new Error('error occured while loading page');
  }

  return (
    <>
      {productsData.map(
        (product: {
          name: string;
          description: string;
          category_id: string;
          price: number;
          stock: number;
          published: boolean;
          featured: boolean;
          image: string | undefined;
          discountedPrice?: number | undefined;
          category?: string;
        }) => (
          <article
            className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-lg transition-all duration-200"
            key={product.name}
          >
            <div className="relative bg-slate-100 aspect-[4/3] overflow-hidden">
              <img
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={product.image}
              />

              <span
                className={
                  type === "featured"
                    ? "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/90 text-white text-[11px] font-semibold tracking-wide"
                    : "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-semibold tracking-wide"
                }
              >
                {type === "featured" ? "Featured" : "New"}
              </span>

              <button
                aria-label={`Add ${product.name} to wishlist`}
                className="wishlist-btn absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-colors shadow-sm"
                type="button"
              >
                <Heart size={16} />
              </button>
            </div>

            <div className="p-4 md:p-5 flex flex-col flex-1 justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {product.category}
                </p>
                <h3 className="text-base font-semibold text-slate-950 mt-1 leading-snug group-hover:text-indigo-600 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-lg font-bold text-slate-950">
                    ₦{product.price.toLocaleString("en-NG")}
                  </span>
                </div>
              </div>

              <button
                className="add-to-cart-btn w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600 transition-colors duration-200 inline-flex items-center justify-center gap-2"
                type="button"
              >
                <ShoppingBag size={15} />
                Add to Cart
              </button>
            </div>
          </article>
        ),
      )}
    </>
  );
}
