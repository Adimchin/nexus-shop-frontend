import { cookies } from "next/headers";
import { ProductForm } from "@/components/admin/products/form/ProductForm";
import { getProductService } from "@/services/nexushop/productServices";

type EditPageProps = {
  params: Promise<{ id: string }>
};

export default async function EditPage({params: paramsPromise}: EditPageProps) {

  const params = await paramsPromise;
  const token = (await cookies()).get("jwt")?.value;

  const {data, error} = await getProductService(params.id, token);

  if (error) {
    console.error("Server Error fetching product data:", error.message);
    throw new Error(error.message);

  }

  return(
    <ProductForm mode="edit" product={data} id={params.id}/>
  );
}