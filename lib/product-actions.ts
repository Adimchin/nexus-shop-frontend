'use server'
import { addProductService, deleteProductService, updateProductService } from '@/services/nexushopServices';

export async function addProduct(productData: {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  published: boolean;
  featured: boolean;
  discountedPrice?: number | undefined;
}, image: string | undefined){
console.log('sending product');
 const { error, data} = await addProductService({...productData, image: image});

 if (error){
  return {error: error}
 }

 return { data: data }

}

export async function deleteProduct(productId: string){
 const { error, data} = await deleteProductService(productId);

 if (error){
  return {error: error}
 }
 
 return { data: data}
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
console.log('updating product', id);
 const { error, data} = await updateProductService(productData, id);

 if (error){
  return {error: error}
 }

 return { data: data}

}