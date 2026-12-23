"use client";
import { Trash } from "lucide-react";
import { deleteProduct } from "@/lib/product-actions";
import { useRouter } from "next/navigation";
import { deleteCategory } from "@/lib/category-actions"; 

interface DeleteButtonprop {
  productId?: string;
  setStatusMessage: React.Dispatch<
    React.SetStateAction<string | undefined | null>
  >;
  page: string;
  category?: string;
}

export function DeleteButton({
  productId,
  setStatusMessage,
  page,
  category,
}: DeleteButtonprop) {
  const router = useRouter();

  const handleProductDelete = async () => {
    let error;
    let parsedRes;
    if (page === "category") {
       parsedRes = await deleteCategory(String(category));
      error = parsedRes.error;
    } else {
       parsedRes = await deleteProduct(String(productId));
      error = parsedRes.error;
    }

    if (error) {
      setStatusMessage(`Error: ${error.message}`);
      
      return;
    }
    const params = new URLSearchParams(window.location.search);
    params.set("page", "1");

    router.push(`?${params.toString()}`);
    setStatusMessage(`Success: ${parsedRes.message}`);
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
