import { cookies } from "next/headers";
import { CategoryForm } from "@/components/admin/categories/CategoryForm";
import { getCategoryService } from "@/services/nexushop/productServices";

type EditPageProps = {
  params: Promise<{ id: string }>
};

export default async function EditPage({params: paramsPromise}: EditPageProps) {

  const params = await paramsPromise;
  const token = (await cookies()).get("jwt")?.value;

  const {data, error} = await getCategoryService(params.id, token);

  if (error) {
    console.error("Server Error fetching category data:", error.message);
    throw new Error(error.message);

  }

  return(
    <CategoryForm mode="edit" category={data} id={params.id}/>
  );
}
