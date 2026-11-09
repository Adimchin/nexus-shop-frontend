import { ProductsView } from "./productsView";
import { getProducts } from "@/services/nexushopServices";

type ProductsSectionProp = {
  params: {
    page?: string;
    categories?: string;
    sort?: string;
    search?: string;
  };
};

export async function ProductSection({ params }: ProductsSectionProp) {
  const productPerPage = 5;

  const currentPage = params.page ? Number(params.page) : 1;

  const offset = 5 * (currentPage - 1);

  const {
    data: filteredData,
    error: filteredDataError,
    count,
  } = await getProducts(params, offset);

  if (filteredDataError) {
    throw new Error(filteredDataError.message);
  }

  const totalProducts = count ?? 0;

  const totalPages = Math.ceil(totalProducts / productPerPage);

  return (
    <div>
      <ProductsView
        totalPages={totalPages}
        filteredData={filteredData}
        currentPage={currentPage}
      />
    </div>
  );
}
