import ProductsListClient from "@/features/products/ProductsListClient";
import { cacheLife } from "next/cache";

export default async function Home() {
  "use cache";
  cacheLife ("hours");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?limit=30`
  );
  const data = await response.json();

  return (
    <main>
      <ProductsListClient products={data.products} />
    </main>
  );
}