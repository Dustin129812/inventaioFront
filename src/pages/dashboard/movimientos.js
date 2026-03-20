'use client';
import { getkardex } from "@/sevice/apiService";
import React, { useEffect, useState } from "react";
import styles from "../../styles/table.module.css";
import { getUsuarios } from "@/sevice/authService";

export default function Movimiento() {
    const [Kardex, setKardex] = useState(false);
    const [query, setQuery] = useState({ userId: '', inicio: '', fin: '' });
    const [users, setUsers] = useState([])
    const [filtredKardex, setFilteredKardex] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchUsers()
    }, [])

    const handleChange = (event) => {
        const { name, value } = event.target;
        setQuery((prev) => ({
            ...prev, [name]: value
        }))
    }

    const fetchUsers = async () => {
        const data = await getUsuarios();
        setUsers(data)
    }
    const fetchMovimientos = async () => {
        if (query.inicio == '' || query.fin == '' || query.userId == '') {
            alert('asigne fechade inicio , fin y el usuario a consultar')
            return
        }
        const data = await getkardex(query.inicio, query.fin, query.userId);
        setKardex(data);
        setFilteredKardex(data);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
        const filtered = Kardex.filter((movimiento) =>
            movimiento.producto.nombre.toLowerCase().includes(e.target.value.toLowerCase()) 
        );
        setFilteredKardex(filtered);
    };

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filtredKardex.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(filtredKardex.length / itemsPerPage);

    return (
        <div>
            <div className="p-4 flex col-span-3">
            <div className="p-2">
            <input
                type="date"
                name="inicio"
                value={query.inicio}
                onChange={handleChange}
                className='bg-gray-400 text-white px-4 rounded-md '
                />
                
            </div>
            <div className="p-2">
            <input
                type="date"
                name="fin"
                value={query.fin}
                onChange={handleChange}
                className='bg-gray-400 text-white px-4 rounded-md'
            />
            </div>
            <div className="p-2">
            <select
                value={query.userId}
                name="userId"
                onChange={handleChange}
                className="w-full px-5 border border-gray-300 rounded-lg bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all cursor-pointer">
                <option value="">Seleccione un Usuario</option>
                {users.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                ))}
            </select>
            
            </div>

            <button className="py-2 px-4 bg-green-600 rounded-md" onClick={fetchMovimientos}>Buscar</button>

            </div>

            <input
                type="text"
                placeholder="Buscar Movimineto"
                value={search}
                onChange={handleSearch}
                className={styles.searchInput}
            />

            <h2 className={styles.title}>Lista de Moviminetos</h2>

            <table className={styles.table}>
                <thead className={styles.thead}>
                    <tr>
                        <th className={styles.th}>Usuario</th>
                        <th className={styles.th}>tipo</th>
                        <th className={styles.th}>Producto</th>
                        <th className={styles.th}>Cantidad</th>
                        <th className={styles.th}>Fecha</th>
                    </tr>
                </thead>

                <tbody>
                    {currentItems.map((kardex, index) => (
                        <tr
                            key={kardex.id}
                            className={`${index % 2 === 0 ? styles.trEven : ""} ${styles.trHover
                                }`}
                        >
                            <td className={styles.td}>{kardex.user.name}</td>
                            <td className={styles.td}>{kardex.tipo}</td>
                            <td className={styles.td}>{kardex.producto.nombre}</td>
                            <td className={styles.td}>{kardex.cantidad}</td>
                            <td className={styles.td}>{new Date(kardex.created_at).toLocaleDateString('es-ES', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric'
                            })}</td>
                        </tr>
                    ))}
                </tbody>
            </table>


            <div className={styles.pagination}>
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    className={styles.pageButton}
                >
                    ⬅ Anterior
                </button>

                <span className={styles.pageInfo}>
                    Página {currentPage} de {totalPages}
                </span>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    className={styles.pageButton}
                >
                    Siguiente ➡
                </button>
            </div>
        </div>
    )
}