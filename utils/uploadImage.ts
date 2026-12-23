import { supabase } from "@/lib/supabase";

export async function uploadImage(
  file: File,
  fileName: string,
  bucket: string = "products",
) {
  try {
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(fileName, file);

    if (uploadError) {
      console.log("ERROR:", uploadError.message);
      return { success: false, error: uploadError.message };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(bucket).getPublicUrl(uploadData.path);

    return { success: true, publicUrl };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function removeImage(
  filePaths: string[],
  bucket: string = "products",
) {
  return supabase.storage.from(bucket).remove(filePaths);
}
