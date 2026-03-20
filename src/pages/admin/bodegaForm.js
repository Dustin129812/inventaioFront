'use client';
import React, { useEffect, useState } from "react";
import { postBodega, updateBodega } from "@/sevice/apiService";

export default function BodegaForm({ onClose, data, refreshData }) {
    const [bodega, setBodega] = useState({ name: "" });

    useEffect(() => {
        if (data) {
            setBodega(data);
        }
    }, [data]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setBodega((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const onSubmit = async () => {
        try {
            if (data?.id) {
                await updateBodega(bodega, data.id);
                alert("Bodega actualizada con éxito");
            } else {
                await postBodega(bodega);
                alert("Bodega creada con éxito");
            }

            onClose();
            refreshData();
        } catch (error) {
            console.error("Error al guardar:", error);
            alert("Hubo un error al procesar la solicitud");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="flex justify-between items-center p-6 border-b">
                    <h3 className="text-xl font-bold text-gray-800">
                        {data ? 'Actualizar Bodega' : 'Nueva Bodega'}
                    </h3>
                    <button
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        onClick={onClose}
                    >
                        <span className="text-2xl">&times;</span>
                    </button>
                </div>


                <div className="p-6 space-y-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la bodega</label>
                    <input
                        name="name"
                        type="text"
                        value={bodega.name || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-colors" onClick={onSubmit}>
                        {data ? "Actualizar Bodega" : "Agregar Bodega"}
                    </button>
                </div>
            </div>
        </div>
    );
}