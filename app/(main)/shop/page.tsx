import { Suspense } from "react";
import { ShopClient } from "@/components/main/shop-page/ShopClient";
import { mockProducts } from "@/components/main/shop-page/mockProducts";

export default function ShopPage() {
  return (
    <main className="bg-white">
      {/* Suspense because ShopClient checks today's date in the
          browser to decide the "New" label. Integration point:
          swap mockProducts for the real getProducts response
          when wiring the API. */}
      <Suspense fallback={null}>
        <ShopClient products={mockProducts} />
      </Suspense>
    </main>
  );
}
