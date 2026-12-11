"use client";

import { createContext, useReducer, type ReactNode, type Dispatch } from "react";

type User = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
};

type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
};

type AuthAction =
    | { type: "LOGIN_SUCCESS"; payload: { user: User; token: string } }
    | { type: "LOGOUT" };

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
    switch (action.type) {
        case "LOGIN_SUCCESS":
            return {
                isAuthenticated: true,
                user: action.payload.user,
                token: action.payload.token,
            };

        case "LOGOUT":
            return initialState;

        default:
            return state;
    }
}

export const AuthContext = createContext<{
    state: AuthState;
    dispatch: Dispatch<AuthAction>;
} | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
}