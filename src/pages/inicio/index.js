"use client";
import Layout from "../../layout/layout";
import ReporteExcel from "../reporte/reporteExcel";
import { useState } from "react";


export default function Inicio(){
    const[showModal,setShowModal]=useState(false)
    return (
        <Layout>
            <div>
                <h1>Bienvenido a la página de inicio</h1>
                    <div>
                        <button onClick={() => setShowModal(true)}>
                        Excel
                        </button>
                
                        {showModal && (
                        <ReporteExcel onClose={() => setShowModal(false)} />
                        )}
                    </div>
            </div>
        </Layout>
    );
}


