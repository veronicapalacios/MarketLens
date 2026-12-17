"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/features/auth/AuthContext";

// Handles login and logout navigation
export default function LogoutButton() {
    const auth = useContext(AuthContext);
    const router = useRouter();

    if (!auth) {
        throw new Error("AuthContext is not available" )
    }

    // Handles login and logout actions
    const handleClick = () => {
        if (auth.state.isAuthenticated) {
            auth.dispatch({ type: "LOGOUT" });
        }

        router.push("/login");
    };

    return (
        <button onClick={handleClick}>
            {auth.state.isAuthenticated ? "Log out" : "Log in"}
        </button>
    );
}