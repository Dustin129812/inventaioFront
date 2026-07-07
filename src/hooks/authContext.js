"use client";
import { createContext, useState, useEffect } from "react";
import { loginRequest, logoutRequest, meRequest } from "@/sevice/authService";


export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    
    // const checkAuth = async () => {
    //     try {
    //         const data = await meRequest();
    //         setUser(data);
    //         localStorage.setItem('rol',JSON.stringify(data.rol))
    //     } catch (error) {
    //         setUser(null);
    //     } finally {
    //         setLoading(false);
    //     }
    // }
    
    useEffect(() => {
        checkAuth();
    },[]);

    // const login = async (email, password) => {
    //     await loginRequest(email, password);
    //     await checkAuth();
    // };

    // const logout = async () => {
    //     await logoutRequest();
    //     setUser(null);
    // };
    const checkAuth = async () => {
        try {
            const data = await meRequest(); // Asegúrate de que esta función envíe el header Authorization
            setUser(data);
        } catch (error) {
            setUser(null);
            // Si falla, limpiamos todo
            localStorage.removeItem("token");
            document.cookie = "isLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        const data = await loginRequest(email, password); // Recibimos { token, user }
        localStorage.setItem("token", data.token);
        
        // Crear cookie para el middleware (expira en 1 día)
        document.cookie = "isLoggedIn=true; path=/; max-age=86400; SameSite=Lax; Secure";
        
        await checkAuth();
    };

    const logout = async () => {
        await logoutRequest();
        setUser(null);
        localStorage.removeItem("token");
        document.cookie = "isLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        window.location.href = "/";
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
