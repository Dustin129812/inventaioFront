"use client";
import Drawer from "../layout/Drawer";
import styles from "../styles/layout.module.css";
import { AuthProvider } from "@/hooks/AuthContext";
export default function Layout({ children }) {

return (
    <AuthProvider>
    <div className={styles.layout}>
        <Drawer />
        <main className={styles.main}>{children}</main>
    </div>
    </AuthProvider>
    );
}