import { DisplayModal } from "@/components/shared/DisplayModal";

import { useState } from "react";
import { DeleteButton } from "../products/deleteButton";

type CateoriesTableProp = {
  categories: {
    category: string;
    count: number;
  }[];
};

export function CategoriesTable({ categories }: CateoriesTableProp) {
  const [statusMessage, setStatusMessage] = useState<string | undefined | null>(
    null,
  );
  return (
    <>
      {statusMessage && (
        <DisplayModal message={statusMessage} setStatus={setStatusMessage} />
      )}

      <table className="w-full text-sm bg-white min-w-120">
        <thead>
          <tr className="text-left text-[#6F778E]/80 text-sm bg-[#6F778E]/5 uppercase border-b border-[#6F778E]/20">
            <th className="px-6 py-2">Category Name</th>
            <th className="px-6 py-2 text-center">Products</th>
            <th className="pr-6 py-2 text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr
              key={category.category}
              className="border-b border-[#6F778E]/20"
            >
              <td className="px-6 py-4 font-label-md text-label-md text-on-surface">
                {category.category}
              </td>
              <td className="text-center px-6 py-4">
                <span className="py-1 text-[#6F778E]/90 px-5 rounded-full bg-[#6F778E]/20 font-semibold">
                  {category.count}
                </span>
              </td>
              <td className="px-6 py-4 text-end">
                <div className="flex items-center justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                  <DeleteButton
                    page="category"
                    setStatusMessage={setStatusMessage}
                    category={category.category}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
