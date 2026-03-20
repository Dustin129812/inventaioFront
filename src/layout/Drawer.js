"use client";
import Link from "next/link";
import styles from "../styles/drawer.module.css";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from 'next/router';
export default function Drawer() {
    const router = useRouter();
    const { logout, user } = useAuth();

    return (
        <div className={styles.drawer}>
            <div className={styles.header}>{user ? user.name : "Cargando..."}</div>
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
                    <li className={styles.navItem}>
                        <Link href="/admin" className={styles.navLink}>Administrador</Link>
                    </li>
                    <li className={styles.navItem}>
                        <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
                    </li>
                </ul>
            </nav>
            <div className={styles.footer}>
                <div className="flex justify-center p-6">
                    <button
                        onClick={async () => { await logout(); router.push('/'); }}
                        className="bg-red-700 text-white  hover:text-red-600"
                    >
                        Cerrar sesión
                    </button>
                </div>
                © 2025
            </div>
        </div>
    );
}