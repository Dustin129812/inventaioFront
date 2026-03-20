"use client";
import React, { useState } from "react";
import { expoExcel } from "@/sevice/apiService";
import styles from "../../styles/Excel.module.css"

export default function ReporteExcel({ onClose }) {
    const [data, setData] = useState({ tipo: "productos", fechaInicio: "", fechaFin: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setData({ ...data, [name]: value });
    };

    const descargarReporte = async () => {
        try {
            setLoading(true);
            await expoExcel(data); // descarga automática
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (

        <div className={styles.container}>
            <button className={styles.btnClose} onClick={onClose}>
                ❌
            </button>
            <label className={styles.label}>
                Tipo de reporte:
                <select
                    name="tipo"
                    value={data.tipo}
                    onChange={handleChange}
                    className={styles.select}
                >
                    <option value="productos">Productos</option>
                    <option value="ingresos">Ingresos</option>
                    <option value="envios">Envios</option>
                </select>
            </label>
            <div className='flex justify-between '>
                <div>
                <label>Fecha Inicio</label>
                    <input
                        type="date"
                        name="fechaInicio"
                        value={data.fechaInicio}
                        onChange={handleChange}
                        className='bg-gray-400 text-white px-4 rounded-md'
                        />
                </div>
                <div>
                        <label>Fecha fin</label>
                    <input
                        type="date"
                        name="fechaFin"
                        value={data.fechaFin}
                        onChange={handleChange}
                        className='bg-gray-400 text-white px-4 rounded-md'
                    />
                </div>
            </div>

            <button
                onClick={async () => {
                    await descargarReporte();
                    onClose();
                }}
                disabled={loading}
                className={styles.button}
            >
                {loading ? "Generando..." : "Descargar Excel"}
            </button>
        </div>
    );
}
