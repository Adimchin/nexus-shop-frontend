"use client";
import { Trash } from "lucide-react";
import { deleteProduct } from "@/lib/product-actions";
import { useRouter } from "next/navigation";

interface DeleteButtonprop { productId: string, setStatusMessage: React.Dispatch<React.SetStateAction<string | undefined | null>> };

export function DeleteButton({ productId, setStatusMessage }: DeleteButtonprop) {

  const router = useRouter();

  const handleProductDelete = async () => {
    const { error: productError } = await deleteProduct(productId);
    if (productError) {
      setStatusMessage(`Error: ${productError}`);
      console.log(`Error: ${productError}`)
      return;
    }
      const params = new URLSearchParams(window.location.search);
      params.set("page", "1");

      router.push(`?${params.toString()}`);
    setStatusMessage(`Success: Product deleted successfully`);
    console.log('product deleted')
  };
  return (
    <>

    <button
      onClick={handleProductDelete}
      className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container/50 rounded-md transition-colors"
      title="Delete"
    >
      <span className="material-symbols-outlined text-lg">
        <Trash size={17} />
      </span>
    </button>

    </>
  );
}
