"use client";

import { createContext, useReducer, useEffect, type ReactNode, type Dispatch } from "react";

// Defines the user information
type User = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
};

// Defines the authentication state 
type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
    refreshToken: string | null;
    isInitialized: boolean; 
};

// Defines the available authentication actions
type AuthAction =
    | { type: "LOGIN_SUCCESS"; payload: { user: User; token: string; refreshToken: string } }
    | { type: "RESTORE_SESSION"; payload: { user: User; token: string; refreshToken: string } | null }
    | { type: "LOGOUT" };

// Initial authentication state
const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
    refreshToken: null,
    isInitialized: false,
};

// Updates the authentication state depending on the action
function authReducer(state: AuthState, action: AuthAction): AuthState {
    switch (action.type) {
        case "LOGIN_SUCCESS":
            return {
                isAuthenticated: true,
                user: action.payload.user,
                token: action.payload.token,
                refreshToken: action.payload.refreshToken,
                isInitialized: true,
            };

        case "RESTORE_SESSION":
            return {
                isAuthenticated: action.payload !== null,
                user: action.payload?.user ?? null,
                token: action.payload?.token ?? null,
                refreshToken: action.payload?.refreshToken ?? null,
                isInitialized: true,
            };

        case "LOGOUT":
            return {
                ...initialState,
                isInitialized: true,
            };

        default:
            return state;
    }
}

// Creates the authentication context
export const AuthContext = createContext<{
    state: AuthState;
    dispatch: Dispatch<AuthAction>;
} | null>(null);

// Provides the authentication context to child components
export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Restore the saved session when the application loads
    useEffect(() => {
        const savedSession = localStorage.getItem("marketlens-session");
        
        if (savedSession) {
            try {
                const session = JSON.parse(savedSession) as {
                    user: User;
                    token: string;
                    refreshToken: string;
                };
                dispatch({
                    type: "RESTORE_SESSION",
                    payload: session,
                });
            } catch {
                localStorage.removeItem("marketlens-session");
                dispatch({
                    type: "RESTORE_SESSION",
                    payload: null,
                });
            }
        } else {
            dispatch({
                type: "RESTORE_SESSION",
                payload: null,
            });
        }
    }, []);

    useEffect(() => {
        if (!state.isInitialized) return;

        if (state.isAuthenticated && state.user && state.token && state.refreshToken) {
            localStorage.setItem(
                "marketlens-session",
                JSON.stringify({
                    user: state.user,
                    token: state.token,
                    refreshToken: state.refreshToken,
                })
            );
        } else {
            localStorage.removeItem("marketlens-session");
        }
    }, [state]);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
}