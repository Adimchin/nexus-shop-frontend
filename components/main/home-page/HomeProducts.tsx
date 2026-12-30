import {
  getProducts,
  getRecentProductsService,
} from "@/services/nexushop/productServices";
import { Reveal } from "@/components/shared/Reveal";
import { ProductCard, type Product } from "@/components/shared/ProductCard";

export async function HomeProducts({ type }: { type?: string }) {
  let productsData;
  let error;

  if (type === "featured") {
    const parsedRes = await getProducts({ featured: true }, 0, 8);
    productsData = parsedRes.data;
    error = parsedRes.error;
  } else {
    const parsedRes = await getRecentProductsService(0, 12);
    productsData = parsedRes.data;
    error = parsedRes.error;
  }

  if (error) {
    console.error(error.message);
    throw new Error("error occured while loading page");
  }

  return (
    <>
      {productsData.map((product: Product, index: number) => (
        <Reveal key={product.id} delay={(index % 4) * 100} className="h-full">
          <ProductCard
            product={product}
            type={type === "featured" ? "featured" : "recent"}
          />
        </Reveal>
      ))}
    </>
  );
}
