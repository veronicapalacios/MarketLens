"use client";

import { useState, useContext } from "react";
import type { SubmitEvent } from "react";
import { AuthContext } from "@/features/auth/AuthContext";
import { useRouter } from "next/navigation";

// Defines the login API response
type LoginResponse = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    accessToken: string;
    refreshToken: string;
};

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const auth = useContext(AuthContext);

    if (!auth) {
        throw new Error("AuthContext is not available");
    }

    // andles the login form submission
    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        setLoading(true);
        setError("");
        
        try {
            // Sends the credentials to DummyJSON
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
                {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            const userData = data as LoginResponse;

            // Updates the global authentication state
            auth.dispatch({
                type: "LOGIN_SUCCESS",
                payload: {
                    user: {
                        id: userData.id,
                        username: userData.username,
                        email: userData.email,
                        firstName: userData.firstName,
                        lastName: userData.lastName,
                    },
                    token: userData.accessToken,
                    refreshToken: userData.refreshToken,
                },
            });

            // Redirects to the home page
            router.push("/");

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("An unexpected error occurred");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <h1>Log in</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        placeholder="Enter your username"
                        autoComplete="username"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />
                </div>

                {error && <p>{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Log in"}
                </button>
            </form>
        </main>
    );
}
