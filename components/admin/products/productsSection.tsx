import { ProductsView } from "./productsView";
import {
  getProducts,
  getRecentProductsService,
  getCategoriesService,
} from "@/services/nexushop/productServices";

type ProductsSectionProp = {
  params: {
    page?: string;
    categories?: string;
    sort?: string;
    search?: string;
  };
  page: string;
};

export async function ProductSection({ params, page }: ProductsSectionProp) {
  const productPerPage = 5;

  const currentPage = params.page ? Number(params.page) : 1;

  const offset = 5 * (currentPage - 1);

  let filteredData;
  let error;
  let count;
  let categoriesData;

  if (page === "products") {
    const parsedRes = await getProducts(params, offset);

    filteredData = parsedRes.data;
    error = parsedRes.error;
    count = parsedRes.count;
  } else if (page === "dashboard") {
    const parsedRes = await getRecentProductsService(offset);

    filteredData = parsedRes.data;
    error = parsedRes.error;
    count = parsedRes.count;
  } else {
    const parsedRes = await getCategoriesService(offset);
     console.log("parsedRes", parsedRes)
    if ("data" in parsedRes) {
      categoriesData = parsedRes.data;
     
    }
    if ("count" in parsedRes) {
     
      count = parsedRes?.count ?? 0;
       console.log('totalPages', count)
    }
    if ("error" in parsedRes) {
      error = parsedRes.error;
    }
  }

  if (error) {
    throw new Error(error.message);
  }

  const totalProducts = count ?? 0;

  const totalPages = Math.ceil(totalProducts / productPerPage);

  return (
    <div>
      <ProductsView
        categories={categoriesData}
        page={page}
        totalPages={totalPages}
        filteredData={filteredData}
        currentPage={currentPage}
      />
    </div>
  );
}
