import { Suspense } from "react";
import { ShopClient } from "@/components/main/shop-page/ShopClient";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import {
  getCategoriesService,
  getProducts,
} from "@/services/nexushop/productServices";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    search?: string;
    inStock?: string;
    onSale?: string;
    page?: string;
    sort?: string;
    maxPrice?: string;
  }>;
}) {
  const filterParams = await searchParams;

  const { category, sort, search, onSale, page, inStock, maxPrice } =
    filterParams;

  console.log(filterParams);
  const { data: categories, error: categoriesError } =
    await getCategoriesService(0, 10);
  if (categoriesError) {
    throw new Error("please try again later");
  }
  const productPerPage = 8;
  const offset = (Number(page ?? 1) - 1) * productPerPage;
  const { data: products, error: productsError, count, maxProductPrice } = await getProducts(
    {
      categories: category,
      sort,
      featured: sort === "featured",
      onSale,
      maxPrice,
      search,
      inStock,
    },
    offset,
    productPerPage,
  );
  if (productsError) {
    throw new Error("please try again later");
  }
  console.log(products);

  return (
    <main className="bg-white">
      <Suspense fallback={<LoadingSpinner />}>
        <ShopClient products={products} categories={categories} count={count} page={page} maxProductPrice={maxProductPrice} />
      </Suspense>
    </main>
  );
}
