import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import ProductDetailsClient from "@/features/products/ProductDetailsClient";

// Defines the product data returned by DummyJSON
type Product = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    thumbnail: string;
};

// Fetches and caches the product data
async function getProduct(id: string): Promise<Product | null> {
    "use cache";
    cacheLife("hours");

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
}

// Server Component that loads the selected product
async function ProductDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    // Gets the ID from the URL
    const { id } = await params;
    const product = await getProduct(id);

    // Displays the 404 page if the product does not exist
    if (!product) {
        notFound();
    }

    //Passes the products data to the Client Component
    return (
        <ProductDetailsClient product={product} />
    );
}

// Main Server Component for the product detail page
export default function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    //Displays a loading message while the product is loading
    return (
        <Suspense fallback={<p>Loading product...</p>}>
            <ProductDetails params={params} />
        </Suspense>
    );
}