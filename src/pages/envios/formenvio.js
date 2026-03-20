"use client";
import React, { useState, useEffect } from "react";
import { getProductos, postEnvios } from "@/sevice/apiService";
import styles from "../../styles/form.module.css";

export default function FormEnvios({ onClose }) {
    const [data, setData] = useState({
        fecha_envio: "",
        direccion: "",
        productos: [],
    });
    const [producto, setProducto] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedProducto, setSelectedProducto] = useState("");
    const [cantidad, setCantidad] = useState(0);
    useEffect(() => {
        fetchProductos();
    }, [])
    const fetchProductos = async () => {
        try {
            const response = await getProductos();
            setProducto(response);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        }
    }
    const handleChange = (event) => {
        const { name, value } = event.target;
        setData({ ...data, [name]: value });
    };

    const agregarProducto = () => {
        if (!selectedProducto || cantidad <= 0) return;

        const prod = producto.find(p => p.id == selectedProducto);

        setData({
            ...data,
            productos: [
                ...data.productos,
                {
                    producto_id: prod.id,
                    nombre: prod.nombre,
                    cantidad
                }
            ]
        });

        setSelectedProducto("");
        setCantidad(0);
    }

    const enviar = async () => {
        const response = await postEnvios(data);

    }
    const eliminarProducto = (index) => {
        const nuevos = data.productos.filter((_, i) => i !== index);
        setData({ ...data, productos: nuevos });
    };

    const filteredProductos = producto.filter((p) =>
        p.nombre.toLowerCase().includes(search.toLowerCase()) ||
        p.codigo?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden transform transition-all p-5">

                <button className={styles.btnClose} onClick={onClose}>
                    ❌
                </button>
                <h2 className="text-xl text-black py-3">Registrar Envio</h2>

                <div className="flex col-2 py-4">

                    <label id='fecha_envio' className="px-2 text-black">Fecha de envio</label>
                    <input
                        type="date"
                        name="fecha_envio"
                        value={data.fecha_envio}
                        onChange={handleChange}
                        className='bg-gray-400 text-white px-2 rounded-md'
                    />
                    <label id="direccion" className="px-2 text-black">Dirección</label><br />
                    <textarea
                        type="text"
                        name="direccion"
                        value={data.direccion}
                        onChange={handleChange}
                        className='px-2 text-black bg-slate-100 border rounded-md'
                    />

                </div>

                <input
                    type="text"
                    placeholder="Filtrar productos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='px-2 text-black bg-slate-100 border rounded-md'
                />

                <div className="relative p-2">
                    <select value={selectedProducto}
                        onChange={(e) => setSelectedProducto(e.target.value)}
                        className="w-full p-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all cursor-pointer">
                        <option value="">Seleccione</option>
                        {filteredProductos.map(p => (
                            <option key={p.id} value={p.id}>{p.nombre}</option>
                        ))}
                    </select>
                    <div className="flex col-1 p-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1 px-2">Cantidad</label>
                        <input
                            type="number"
                            value={cantidad}
                            onChange={(e) => setCantidad(e.target.value)}
                            className="px-2 border border-gray-300 rounded-lg bg-white text-xl text-gray-700"
                        />
                    </div>
                    <button className="bg-green-400 text-black py-1 px-2 rounded-md" onClick={agregarProducto}>+ Agregar</button>
                </div>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.productos.map((prod, index) => (
                            <tr key={prod.id}>
                                <td>{prod.nombre}</td>
                                <td>{prod.cantidad}</td>
                                <td>
                                    <button
                                        className={styles.btnDelete}
                                        onClick={() => eliminarProducto(index)}
                                    >
                                        ❌
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <button onClick={() => { enviar(); onClose(); }} className={styles.btnSave}>
                    Guardar Ingreso
                </button>
            </div>
        </div>
    );

}