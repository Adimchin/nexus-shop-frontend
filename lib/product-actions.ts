'use server'
import {type ProductInput} from '@/lib/zod/product-schema'
import { supabase } from './supabase'

export async function addProduct(productData: {
  name: string;
  description: string;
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