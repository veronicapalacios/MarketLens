import { notFound } from "next/navigation";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { Suspense } from "react";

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
        <main>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>Category: {product.category}</p>
            <p>Price: {product.price} €</p>
            <p>Rating: {product.rating}</p>
            <p>Stock: {product.stock}</p>
            <Image
                src={product.thumbnail}
                alt={product.title}
                width={300}
                height={300}
            />
        </main>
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