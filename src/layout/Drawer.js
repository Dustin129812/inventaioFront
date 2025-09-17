"use client";
import Link from "next/link";
import styles from "../styles/drawer.module.css";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from 'next/router';
export default function Drawer() {
const router = useRouter();
const { logout, isAuthenticated } = useAuth();

    if (!isAuthenticated) return null;

    return (
    <div className={styles.drawer}>
        <div className={styles.header}>Mi App</div>
        <nav>
        <ul className={styles.navList}>
            <li className={styles.navItem}>
            <Link href="/inicio" className={styles.navLink}>Inicio</Link>
            </li>
            <li className={styles.navItem}>
            <Link href="/productos" className={styles.navLink}>Productos</Link>
            </li>
            <li className={styles.navItem}>
            <Link href="/ingresos" className={styles.navLink}>Ingresos</Link>
            </li>
            <li className={styles.navItem}>
            <Link href="/envios" className={styles.navLink}>Envios</Link>
            </li>
        </ul>
        </nav>
            <button
                onClick={async()=>{await logout();router.push('/');}}
                
            >
                Cerrar sesión
            </button>
        <div className={styles.footer}>© 2025</div>
    </div>
    );
}