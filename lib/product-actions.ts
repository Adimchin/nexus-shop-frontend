'use server'
import { cookies } from 'next/headers';
import { addProductService, deleteProductService, updateProductService } from '@/services/nexushop/productServices';
import { revalidatePath } from 'next/cache';

export async function addProduct(productData: {
  name: string;
  description: string;
  category_id: string;
  price: number;
  stock: number;
  published: boolean;
  featured: boolean;
  discountedPrice?: number | undefined;
}, image: string | undefined){

 const token = (await cookies()).get("jwt")?.value;
 const { error, data} = await addProductService({...productData, image: image}, token);

 if (error){
  return {error: error}
 }

 return { data: data }

}

export async function deleteProduct(productId: string){
 const token = (await cookies()).get("jwt")?.value;
 const { error, data, message} = await deleteProductService(productId, token);

 if (error){
  return {error: error}
 }

 return { data, message}
}

export async function updateProduct(productData: {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  image: string
  published: boolean;
  featured: boolean;
  discountedPrice?: number | undefined;
}, id: string | undefined){

 const token = (await cookies()).get("jwt")?.value;
 const { error, data} = await updateProductService(productData, id, token);

 if (error){
  return {error: error}
 }

 revalidatePath('/admin/dashboard');
 revalidatePath('/admin/products'); 
 return { data: data}

}