'use cient';
import React, { useEffect, useState } from "react";
import styles from "../../styles/table.module.css";
import UserForm from "./userForm";
import { getUsuarios } from "@/sevice/authService";

export default function UserTable() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [usuarios, setUsuarios] = useState([]);
    const [filtredUser, setFilteredUser] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchUsuarios();
    }, []);

    const fetchUsuarios = async () => {
        const data = await getUsuarios();
        setUsuarios(data);
        setFilteredUser(data);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
        const filtered = usuarios.filter((bodega) =>
            bodega.name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredUser(filtered);
    };
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filtredUser.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(filtredUser.length / itemsPerPage);

    const abrirModalNuevo = () => {
        setSelectedUser(null);
        setIsModalOpen(true);
    };


    const abrirModalEditar = (user) => {
        console.log('Para editar: ',user)
        setSelectedUser(user);
        setIsModalOpen(true);
    };
    const eliminarBodega = async (id) => {
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar esta bodega?");
        if (!confirmar) return;

        try {
            await deleteBodega(id);
            alert('Bodega eliminada con éxito');

            fetchBodegas();
        } catch (error) {
            console.error("Error al eliminar:", error);
            alert("No se pudo eliminar la bodega");
        }
    }
    return (
        <div>
            {isModalOpen && <UserForm
                onClose={() => { setIsModalOpen(false) }}
                data={selectedUser}
                refreshData={fetchUsuarios}
            />}
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-colors" onClick={abrirModalNuevo}>
                +Agregar Usuario
            </button>
            <div className={styles.container}>
                <input
                    type="text"
                    placeholder="Buscar Usuario..."
                    value={search}
                    onChange={handleSearch}
                    className={styles.searchInput}
                />

                <h2 className={styles.title}>Lista de Usuarios</h2>

                <table className={styles.table}>
                    <thead className={styles.thead}>
                        <tr>
                            <th className={styles.th}>Nombre</th>
                            <th className={styles.th}>Email</th>
                            <th className={styles.th}>Rol</th>
                            <th className={styles.th}>Bodega</th>
                            <th className={styles.th}>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentItems.map((usuario, index) => (
                            <tr
                                key={usuario.id}
                                className={`${index % 2 === 0 ? styles.trEven : ""} ${styles.trHover
                                    }`}
                            >
                                <td className={styles.td}>{usuario.name}</td>
                                <td className={styles.td}>{usuario.email}</td>
                                <td className={styles.td}>{usuario.role.name}</td>
                                <td className={styles.td}>{usuario.bodega.name}</td>
                                <td className={styles.buttonAccion}>
                                    <button
                                        className={styles.buttonDelete}
                                        onClick={() => eliminarBodega(usuario.id)}
                                    >Eliminar</button>

                                    <button
                                        className={styles.buttonUpdate}
                                        onClick={() => abrirModalEditar(usuario)}
                                    >Actualizar</button>
                                </td>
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
        </div>
    )
}