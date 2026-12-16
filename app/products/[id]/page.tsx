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
        `https://dummyjson.com/products/${id}`
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
}

// Loads and displays the product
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

    return (
        <ProductDetailsClient product={product} />
    );
}

// Wraps the dynamic content in Suspense
export default function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense fallback={<p>Loading product...</p>}>
            <ProductDetails params={params} />
        </Suspense>
    );
}