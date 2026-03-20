"use client";
import { useContext } from "react";
import { AuthContext } from "@/hooks/authContext"; 

export function useAuth() {
return useContext(AuthContext);
}
