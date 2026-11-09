import { ProductForm } from "@/components/admin/products/form/ProductForm";
import { getProductService } from "@/services/nexushopServices";

type EditPageProps = {
  params: Promise<{ id: string }>
};

export default async function EditPage({params: paramsPromise}: EditPageProps) {

  const params = await paramsPromise;

  const {data, error} = await getProductService(params.id);

  if (error) {
    console.error("Server Error fetching product data:", error.message);
    throw new Error(error.message);
    
  }

  return(
    <ProductForm mode="edit" product={data} id={params.id}/>
  );
}