'use server'

import { cookies } from "next/headers";
import {
  createCategoryService,
  deleteCategoryService,
  getCategoriesService,
  updateCategoryService,
} from "@/services/nexushop/productServices";
import { revalidatePath } from "next/cache";

export async function getAllCategories() {
  const token = (await cookies()).get("jwt")?.value;
  const res = await getCategoriesService(undefined, undefined, token);

  if ("error" in res) {
    return { error: res.error };
  }

  return { data: res.data ?? [] };
}

export async function createCategory(categoryData: {
  name: string;
  description: string;
  img_url: string;
}) {
  const token = (await cookies()).get("jwt")?.value;
  const { error, data, message, status } =
    await createCategoryService(categoryData, token);

  if (error) {
    return { error };
  }

  revalidatePath("/admin/categories");
  revalidatePath("/admin/products/add");

  return { status, data, message };
}

export async function deleteCategory(categoryId: string) {
  const token = (await cookies()).get("jwt")?.value;
  const { error, message } = await deleteCategoryService(categoryId, token);

  if (error) {
    return { error };
  }

  revalidatePath("/admin/categories");
  revalidatePath("/admin/products/add");

  return { message };
}

export async function updateCategory(
  categoryData: {
    name: string;
    description: string;
    img_url: string;
  },
  id: string | undefined,
) {
  const token = (await cookies()).get("jwt")?.value;
  const { error, data, message, status } = await updateCategoryService(
    categoryData,
    id,
    token,
  );

  if (error) {
    return { error };
  }

  revalidatePath("/admin/categories");
  revalidatePath("/admin/products/add");

  return { status, data, message };
}
