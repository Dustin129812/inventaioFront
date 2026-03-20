'use client';
import React, { useEffect, useState } from "react";
import { postProducto, updateProducto } from "@/sevice/apiService";


export default function ProductoForm({ onClose, data, refreshData }) {
    const [producto, setProducto] = useState({
        nombre: "",
        codigo: "",
        item: ""
    });

    useEffect(() => {
        if (data) {
            setProducto(data);
        }
    }, [data]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setProducto((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        try {
            if (data?.id) {
                await updateProducto(producto, data.id);
                alert('Producto actualizado con éxito');
            } else {
                await postProducto(producto);
                alert('Producto creado con éxito');
            }
            refreshData(); // Refresca la tabla
            onClose();     // Cierra el modal tras el éxito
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
                        {data ? '📝 Actualizar Producto' : '📦 Nuevo Producto'}
                    </h3>
                    <button 
                        className="text-gray-400 hover:text-red-500 transition-colors" 
                        onClick={onClose}
                    >
                        <span className="text-2xl">&times;</span>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Producto</label>
                        <textarea
                            type="text"
                            name="nombre"
                            value={producto.nombre}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            placeholder="Ej. Laptop Dell"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Código</label>
                        <input
                            type="text"
                            name="codigo"
                            value={producto.codigo}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            placeholder="PROD-001"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Item</label>
                        <input
                            type="text"
                            name="item"
                            value={producto.item}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-colors"
                        >
                            {data ? 'Guardar Cambios' : 'Crear Producto'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}