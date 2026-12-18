"use client"

import { useContext, useState } from "react";
import type { SubmitEvent } from "react";
import { AuthContext } from "@/features/auth/AuthContext";

//Defines the product properties used by the form
type Product = {
    id: number;
    title: string;
    description: string;
    price: number;
}

type ProductEditFormProps = {
    product: Product;
    onProductUpdated: (updatedProduct: Product) => void;
}

export default function ProductEditForm({ product, onProductUpdated, }: ProductEditFormProps) {
    const auth = useContext(AuthContext);

    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(product.title);
    const [description, setDescription] = useState(product.description);
    const [price, setPrice] = useState(String(product.price));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    
    if (!auth) {
        throw new Error("AuthContext is not available");
    }

    // Only authenticated users can edit products
    if (!auth.state.isAuthenticated) {
        return null;
    }

    // Handles the product update
    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/products/${product.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${auth.state.token}`,
                },
                body: JSON.stringify({
                    title,
                    description,
                    price: Number(price),
                }),
            }
        );

        if (!response.ok) {
            throw new Error("Could not update the product");
        }

        const updatedProduct = await response.json();

        onProductUpdated({
            id: product.id,
            title: updatedProduct.title,
            description: updatedProduct.description,
            price: updatedProduct.price,
        });

        setSuccess("Product updated successfully!");
        setIsEditing(false);

    } catch (error) {
    console.error("Update error:", error);
    setError("An error occurred while updating the product");
    } finally {
        setLoading(false);
    }
};
    

    return (
        <section>
            <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
            >
                {isEditing ? "Cancel" : "Edit product"}
            </button>

            {isEditing && (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="price">Price</label>
                        <input
                            id="price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={price}
                            onChange={(event) => setPrice(event.target.value)}
                            required
                        />
                    </div>

                    {error && <p>{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save changes"}
                    </button>
                </form>
            )}

            {success && <p>{success}</p>}
        </section>
    );
}