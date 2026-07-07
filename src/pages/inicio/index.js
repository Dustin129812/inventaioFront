"use client";
import Layout from "../../layout/layout";
import ReporteExcel from "../reporte/reporteExcel";
import { useEffect, useState } from "react";
import { ImportExcel } from "@/sevice/apiService";
import styles from "../../styles/inicio.module.css";
import { useRouter } from "next/navigation";


export default function Inicio() {
    const [loading, setLoading] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [excel, setExcel] = useState(null)
    const router = useRouter();
    const [loadingPage, setLoadingPage] = useState(true);

    useEffect(() => {
        meRequest()
            .then(() => setLoadingPage(false)) // Si funciona, dejamos pasar
            .catch(() => router.push("/")); // Si falla (401), al login
    }, [router]);

    if (loadingPage) return <p>Cargando...</p>;

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setExcel(file);
        if (file) {
            importar(file);
        }
    };

    const importar = async (file) => {
        try {
            setLoading(true)
            const response = await ImportExcel(file);
            alert(response.message || "Importación exitosa");
        } catch (err) {
            alert(err.error || err.message);
        } finally {
            setLoading(false)
        }
    };
    return (
        <Layout>
            <div className={styles.container}>
                <h1 className={styles.title}>Bienvenido a la página de inicio</h1>
                {loading ? (
                    <div>
                        <h3>Cargando excel...</h3>
                        {excel && <p className={styles.fileName}>Archivo seleccionado: {excel.name}</p>}
                    </div>
                ) : (
                    <div>
                        <div>
                            <button
                                className={styles.button}
                                onClick={() => setShowModal(true)}
                            >
                                Reporte Excel
                            </button>
                            {showModal && (
                                <div className={styles.modalOverlay}>
                                    <div className={styles.modalContent}>
                                        <ReporteExcel onClose={() => setShowModal(false)} />
                                    </div>
                                </div>
                            )}
                        </div>
                        <br />
                        <div>
                            <label htmlFor="excelUpload" className={styles.uploadBtn}>
                                📂 Subir Excel
                            </label>
                            <input
                                type="file"
                                id="excelUpload"
                                accept=".xls,.xlsx"
                                style={{ display: "none" }}
                                onChange={handleFileChange}
                                disabled={loading}
                            />
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}


