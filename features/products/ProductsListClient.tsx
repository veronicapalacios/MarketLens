"use client";

import { useState, useMemo, useEffect } from "react";
import LogoutButton from "@/features/auth/LogoutButton";
import { getStoredProducts, getDeletedProducts } from "@/lib/product-storage";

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
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError("");

            try {
                const url = "https://dummyjson.com/products?limit=30";
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Error al cargar los productos");
                }
                const data = await response.json();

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
                setError("No se han podido cargar los productos");
            } finally { 
                setLoading(false);
            } 
        };
        fetchProducts();
    }, [search, category, minPrice, maxPrice]);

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

    return (
        <section>
            <h1>Catálogo de productos</h1>
            <LogoutButton/>
            {loading && <p>Cargando productos...</p>}
            {error && <p>{error}</p>}
            <div>
                <input
                type="text"
                placeholder="Buscar producto..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                />

                <input
                type="text"
                placeholder="Categoría"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                />

                <input
                type="number"
                placeholder="Precio mínimo"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                />

                <input
                type="number"
                placeholder="Precio máximo"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                />
            </div>

            <p>Productos encontrados: {filteredProducts.length}</p>

            <div>
                {filteredProducts.map((product) => (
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