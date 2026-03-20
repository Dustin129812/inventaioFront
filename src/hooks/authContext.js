"use client";
import { createContext, useState, useEffect } from "react";
import { loginRequest, logoutRequest, meRequest } from "@/sevice/authService";


export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    
    const checkAuth = async () => {
        try {
            const data = await meRequest();
            setUser(data);
            localStorage.setItem('rol',JSON.stringify(data.rol))
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        checkAuth();
    },[]);

    const login = async (email, password) => {
        await loginRequest(email, password);
        await checkAuth();
    };

    const logout = async () => {
        await logoutRequest();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
