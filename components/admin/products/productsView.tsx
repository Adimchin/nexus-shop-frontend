'use client'

import { FilterSection } from "./filterSection";
import { Suspense, useTransition} from "react";
import ProductsTable from "./productsTable";
import { PaginationButtons } from "./paginationButtons";

type ProductViewProps = {
  totalPages: number;
  currentPage: number;
  filteredData: {
  name: string;
  price: number;
  stock: number;
  featured: boolean;
  category: string;
  id: string;
  image: string;
  discount_price: number;
  published: boolean;
  description: string;
  created_at: string;
}[];
}
export function ProductsView({totalPages, currentPage, filteredData}: ProductViewProps){
  const [isPending, startTransition]= useTransition();

  const productsLength = filteredData.length;

  return (
      <div>
        <FilterSection startTransition={startTransition}/>
  
        <section className="rounded-md border border-[#6F778E]/30 mt-6">
          <div className="overflow-x-auto text-left pb-2">
            <Suspense fallback={<div>fetching products</div>}>
              <ProductsTable filteredData={filteredData} isPending={isPending}/>
            </Suspense>
           
          </div>
           <PaginationButtons
           productsLength={productsLength}
              totalPages={totalPages}
              currentPage={currentPage}
              startTransition={startTransition}
            />
        </section>
      </div>
    );
}