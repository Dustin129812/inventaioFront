'use client';
import React, { useEffect, useState } from "react";
import { register, updateUser, roles } from "@/sevice/authService";
import { getBodegas } from "@/sevice/apiService";

export default function UserForm({ onClose, data, refreshData }) {
    const [usuario, setUsuario] = useState({
        name: '',
        email: '',
        roleId: '',
        bodegaId:'',
        password: ''
    })
    const [rol, setRol] = useState([]);
    const [bodega, setBodega] = useState([]);
    useEffect(() => {
        fetchRoles();
        fetchBodegas();
    }, [])

    useEffect(() => {
        if (data) {
            setUsuario({
                ...data,
                password: "",
                roleId: data.role?.id || "",
                bodegaId: data.bodega?.id||""
            });
        } else {
            setUsuario({
                name: '',
                email: '',
                roleId: '',
                bodegaId:'',
                password: ''
            })
        }
    }, [data])

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUsuario((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const fetchRoles = async () => {
        const response = await roles();
        setRol(response);
    }
    const fetchBodegas = async () => {
        const response = await getBodegas();
        setBodega(response);
    }
    const onSubmit = async () => {
        try {
            if (data?.id) {
                await updateUser(usuario, data.id);
                alert('Se actualizo el usuario con exito');
            } else {
                await register(usuario)
                alert('Nuevo usuario registrado')
            }
            refreshData();
            onClose();

        } catch (error) {
            console.error("Error al guardar:", error);
            alert("Hubo un error al procesar la solicitud");
        }
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="flex justify-between items-center p-6 border-b">
                    <h3 className="text-xl font-bold text-gray-800">
                        {data ? 'Actualizar Usuario' : 'Nuevo Usuario'}
                    </h3>
                    <button
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        onClick={() => {
                            onClose()
                            setUsuario({
                                name: '',
                                email: '',
                                roleId: '',
                                bodegaId:'',
                                password: ''
                            })
                        }}
                    >
                        <span className="text-2xl">&times;</span>
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                    <input
                        name="name"
                        type="text"
                        value={usuario.name || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <label className="block text-sm font-medium text-gray-700 mb-1">email</label>
                    <input
                        name="email"
                        type="email"
                        autoComplete="off"
                        value={usuario.email || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Asignar Rol
                    </label>
                    <div className="relative">
                        <select
                            name="roleId"
                            value={usuario.roleId || ""}
                            onChange={handleChange}
                            className="w-full p-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all cursor-pointer"
                            required
                        >
                            <option value="">Selecciona el rol</option>
                            {rol.map((r) => (
                                <option key={r.id} value={r.id}>
                                    {r.name}
                                </option>
                            ))}
                        </select>

                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Asignar Bodega
                    </label>
                    <div className="relative">
                        <select
                            name="bodegaId"
                            value={usuario.bodegaId || ""}
                            onChange={handleChange}
                            className="w-full p-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all cursor-pointer"
                            required
                        >
                            <option value="">Selecciona la bodega</option>
                            {bodega.map((b) => (
                                <option key={b.id} value={b.id}>
                                    {b.name}
                                </option>
                            ))}
                        </select>

                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    {!data && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                            <input
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                onChange={handleChange}
                                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                required
                            />
                        </div>
                    )}

                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-colors" onClick={onSubmit}>
                        {data ? "Actualizar Usuario" : "Registrar Usuario"}
                    </button>
                </div>
            </div>
        </div>
    )
}