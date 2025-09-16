"use client";
import Link from "next/link";

export default function Drawer() {
    return(
        <div>
            <nav>
                <ul> 
                    <li>
                        <Link href="/inicio">Inicio</Link>
                    </li>
                    <li>
                        <Link href="/productos">Productos</Link>
                    </li>
                    <li>
                        <Link href="/ingresos">Ingresos</Link>
                    </li>
                    <li>
                        <Link href="/envios">Envios</Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}