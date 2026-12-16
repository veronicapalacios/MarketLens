"use client"

import { useEffect, useState } from "react";
import Image from "next/image";
import ProductEditForm from "@/features/products/ProductEditForm";
import { getStoredProducts, saveStoredProduct } from "@/lib/product-storage";
import ProductDeleteButton from "@/features/products/ProductDeleteButton";

//Defines the complete product data
type Product = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    thumbnail: string;
}

type ProductDetailsClientProps = {
    product: Product;
};

export default function ProductDetailsClient({
    product,
}: ProductDetailsClientProps) {
    const [currentProduct, setCurrentProduct] = useState(product);

    // Restores locally saved changes
    useEffect(() => {
        const storedProducts = getStoredProducts();

        const savedProduct = storedProducts.find(
            (storedProduct) => storedProduct.id === product.id
        );

        if (savedProduct) {
            setCurrentProduct({
                ...product,
                ...savedProduct,
            });
        }
    }, [product]);

    // Updates the product displayed on screen
    function handleProductUpdated(updatedProduct: {
        id: number;
        title: string;
        description: string;
        price: number;
    }) {
        setCurrentProduct((currentProduct) => ({
            ...currentProduct,
            ...updatedProduct,
        }));

        saveStoredProduct(updatedProduct);
    }

    return (
        <main>
            <h1>{currentProduct.title}</h1>
            <p>{currentProduct.description}</p>
            <p>Category: {currentProduct.category}</p>
            <p>Price: {currentProduct.price} €</p>
            <p>Rating: {currentProduct.rating}</p>
            <p>Stock: {currentProduct.stock}</p>

            <Image
                src={currentProduct.thumbnail}
                alt={currentProduct.title}
                width={300}
                height={300}
            />

            <ProductEditForm
                product={{
                    id: currentProduct.id,
                    title: currentProduct.title,
                    description: currentProduct.description,
                    price: currentProduct.price,
                }}
                onProductUpdated={handleProductUpdated}
            />
            <ProductDeleteButton productId={currentProduct.id} />
        </main>
    );
}