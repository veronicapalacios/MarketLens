"use client";

import { createContext, useReducer, type ReactNode, type Dispatch } from "react";

//Defines the user information
type User = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
};

//Defines the authentication state 
type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
};

//Defines the available authentication actions
type AuthAction =
    | { type: "LOGIN_SUCCESS"; payload: { user: User; token: string } }
    | { type: "LOGOUT" };

//Initial authentication state
const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
};

//Updates the authentication state depending on the action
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

//Creates the authentication context
export const AuthContext = createContext<{
    state: AuthState;
    dispatch: Dispatch<AuthAction>;
} | null>(null);

//Provides the authentication context to child components
export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
}