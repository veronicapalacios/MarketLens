"use client";

import { useState } from "react";

type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
};

type ProductsListClientProps = {
    products: Product[];
};

export default function ProductsListClient({ products: initialProducts }: ProductsListClientProps) {
    const [products, setProducts] = useState<Product[]>(initialProducts);

    return (
        <section>
            <h1>Catálogo de productos</h1>
            <p>Productos disponibles: {products.length}</p>

            <div>
                {products.map((product) => (
                    <article key={product.id}>
                        <h2>{product.title}</h2>
                        <p>Categoría: {product.category}</p>
                        <p>Precio: {product.price} €</p>
                        <p>Valoración: {product.rating}</p>
                        <p>Stock: {product.stock}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}