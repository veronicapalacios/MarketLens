"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/features/auth/AuthContext";

export default function LogoutButton() {
    const auth = useContext(AuthContext);
    const router = useRouter();

    if (!auth) {
        throw new Error("AuthContext is not available" )
    }

    const handleLogout = () => {
        auth.dispatch({ type: "LOGOUT"});
        router.push("/login");
    }

    return (
        <button onClick={handleLogout}>
            Log out
        </button>
    );
}