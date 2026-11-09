
export default function ProductTableSkeleton() {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 ">
      <table className="w-full min-w-[800px]">
        <thead className="bg-gray-50">
          <tr>
            {["Product", "Category", "Price", "Stock","featured", "Status", "Actions"].map(
              (heading) => (
                <th
                  key={heading}
                  className="px-6 py-4 text-left text-sm font-medium text-gray-500"
                >
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {Array.from({ length: 7 }).map((_, index) => (
            <tr key={index} className="animate-pulse">
              {/* Product */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-200" />
                  <div className="space-y-2">
                    <div className="h-4 w-32 rounded bg-gray-200" />
                    <div className="h-3 w-20 rounded bg-gray-100" />
                  </div>
                </div>
              </td>

              {/* Category */}
              <td className="px-6 py-4">
                <div className="h-4 w-24 rounded bg-gray-200" />
              </td>

              {/* Price */}
              <td className="px-6 py-4">
                <div className="h-4 w-16 rounded bg-gray-200" />
              </td>

              {/* Stock */}
              <td className="px-6 py-4">
                <div className="h-4 w-10 rounded bg-gray-200" />
              </td>

              {/* Status */}
              <td className="px-6 py-4">
                <div className="h-6 w-20 rounded-full bg-gray-200" />
              </td>

               {/* featured */}
              <td className="px-6 py-4">
                <div className="h-6 w-20 rounded-full bg-gray-200" />
              </td>

              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-lg bg-gray-200" />
                  <div className="h-8 w-8 rounded-lg bg-gray-200" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <span className="sr-only">Loading products...</span>
    </div>
  );
}
