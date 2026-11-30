
import { PackageOpen } from "lucide-react";

export default function EmptyProducts({ page }: { page: string }) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center bg-transparent px-6 text-center">
      <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-blue-50">
        <PackageOpen
          size={48}
          strokeWidth={1.3}
          className="text-blue-600"
        />
      </div>

      <h2 className="text-xl font-semibold text-gray-900">
        No products found
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
        {page === "dashboard" ? "There are no products added within the past one week" : "Your product inventory is empty. Add your first product to get started."}
      </p>

    </div>
  );
}
