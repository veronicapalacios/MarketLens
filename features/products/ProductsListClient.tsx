"use client";

import { useState, useMemo, useEffect } from "react";
import LogoutButton from "@/features/auth/LogoutButton";
import { getStoredProducts, getDeletedProducts } from "@/lib/product-storage";
import Link from "next/link";

// Defines the product data structure
type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
};

// Defines the props recived from the server Component
type ProductsListClientProps = {
    products: Product[];
};

export default function ProductsListClient({ products: initialProducts }: ProductsListClientProps) {
    // Manages the product list and filter values
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    // Manages loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetches products when the search or filters change
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError("");

            try {
                const url = `${process.env.NEXT_PUBLIC_API_URL}/products?limit=30`;
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Error loading products");
                }
                const data = await response.json();
                
                //Retrieves locally modified and deleted products
                const storedProducts = getStoredProducts();
                const deletedProducts = getDeletedProducts();

                // Applies local changes and removes deleted products
                const updatedProducts = data.products
                    .map((product: Product) => {
                        const storedProduct = storedProducts.find(
                            (stored) => stored.id === product.id
                        );

                        return storedProduct
                            ? { ...product, ...storedProduct }
                            : product;
                    })
                    .filter((product: Product) => !deletedProducts.includes(product.id));

                setProducts(updatedProducts);
            } catch {
                setError("Could not load products");
            } finally { 
                setLoading(false);
            } 
        };
        fetchProducts();
    }, [search, category, minPrice, maxPrice]);

    // Filters products by search text, category and price range
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch = product.title
                .toLowerCase()
                .includes(search.trim().toLowerCase());
            const matchesCategory = category === "" || product.category === category;
            const matchesMinPrice = minPrice === "" || product.price >= Number(minPrice);
            const matchesMaxPrice = maxPrice === "" || product.price <= Number(maxPrice);

            return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        });
    }, [products, search, category, minPrice, maxPrice]);

    // Generates a sorted list od unique product categories
    const categories = useMemo(() => {
        return [...new Set(products.map((product) => product.category))].sort();
    }, [products]);

    return (
        <section>
            <h1>Product Catalog</h1>
            <LogoutButton/>
            {loading && <p>Loading products...</p>}
            {error && <p>{error}</p>}
            <div>
                <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="">All categories</option>

                    {categories.map((categoryName) => (
                        <option key={categoryName} value={categoryName}>
                            {categoryName}
                        </option>
                    ))}
                </select>

                <input
                type="number"
                placeholder="Minimum price"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                />

                <input
                type="number"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                />
            </div>

            <p>Products found: {filteredProducts.length}</p>

            <div>
                {filteredProducts.map((product) => (
                    <article key={product.id}>
                        <Link href={`/products/${product.id}`}>
                            <h2>{product.title}</h2>
                            <p>Category: {product.category}</p>
                            <p>Price: {product.price} €</p>
                            <p>Rating: {product.rating}</p>
                            <p>Stock: {product.stock}</p>
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}