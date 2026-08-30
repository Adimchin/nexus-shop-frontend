'use server'
import {type ProductInput} from '@/lib/zod/product-schema'
import { supabase } from './supabase'
import { revalidatePath } from 'next/cache';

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
 const {error} = await supabase.from('products').insert({...productData, img_url: image})
 if(error){
  return {success:false , error: error.message}
 }
 return {success:true}
}

export async function deleteProduct(productId: string){
  const { error } = await supabase
  .from("products")
  .delete()
  .eq("id", productId);
  if(error){
  return {success:false , error: error.message}
 }
 revalidatePath('/admin/products');
 return {success:true}
}