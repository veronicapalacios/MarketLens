"use client"

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/features/auth/AuthContext";
import { removeStoredProduct, saveDeletedProduct } from "@/lib/product-storage";

//Defines the component properties
type ProductDeleteButtonProps = {
    productId: number;
}

export default function ProductDeleteButton({productId,}: ProductDeleteButtonProps) {
    const auth = useContext(AuthContext);
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!auth) {
        throw new Error("AuthContext is not available");
    }

    // Only authenticated users can delete products
    if (!auth.state.isAuthenticated) {
        return null;
    }
    // Handles the product deletion
    const handleDelete = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${auth.state.token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Could not delete the product");
            }

            removeStoredProduct(productId);
            saveDeletedProduct(productId);

            router.push("/");

        } catch (error) {
            console.error("Delete error:", error);
            setError("An error occurred while deleting the product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button
                onClick={handleDelete}
                disabled={loading}
            >
                {loading ? "Deleting..." : "Delete product"}
            </button>

            {error && <p>{error}</p>}
        </div>
    );
}