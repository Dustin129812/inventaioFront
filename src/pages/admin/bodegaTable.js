import React, { useEffect, useState } from "react";
import { getBodegas, deleteBodega } from "../../sevice/apiService";
import styles from "../../styles/table.module.css";
import BodegaForm from "./bodegaForm";

export default function BodegaTable() {
    const [bodegas, setBodegas] = useState([]);
    const [filtredBodegas, setFilteredBodegas] = useState([]);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBodega, setSelectedBodega] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchBodegas();
    }, []);

    const fetchBodegas = async () => {
        const data = await getBodegas();
        setBodegas(data);
        setFilteredBodegas(data);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
        const filtered = bodegas.filter((bodega) =>
            bodega.name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredBodegas(filtered);
    };
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filtredBodegas.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(filtredBodegas.length / itemsPerPage);

    const abrirModalNuevo = () => {
        setSelectedBodega(null);
        setIsModalOpen(true);
    };


    const abrirModalEditar = (bodega) => {
        setSelectedBodega(bodega);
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
            {isModalOpen && (
                <BodegaForm
                    onClose={() => setIsModalOpen(false)}
                    data={selectedBodega}
                    refreshData={fetchBodegas}
                />
            )}
            <div>
                <button className={styles.button} onClick={abrirModalNuevo}>
                    + Agregar Bodega
                </button>
            </div>

            <div className={styles.container}>
                <input
                    type="text"
                    placeholder="Buscar bodega..."
                    value={search}
                    onChange={handleSearch}
                    className={styles.searchInput}
                />

                <h2 className={styles.title}>Lista de Bodegas</h2>

                <table className={styles.table}>
                    <thead className={styles.thead}>
                        <tr>
                            <th className={styles.th}>nombre</th>
                            <th className={styles.th}>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentItems.map((bodega, index) => (
                            <tr
                                key={bodega.id}
                                className={`${index % 2 === 0 ? styles.trEven : ""} ${styles.trHover
                                    }`}
                            >
                                <td className={styles.td}>{bodega.name}</td>
                                <td className={styles.buttonAccion}>
                                    <button
                                        className={styles.buttonDelete}
                                        onClick={() => eliminarBodega(bodega.id)}
                                    >Eliminar</button>

                                    <button
                                        className={styles.buttonUpdate}
                                        onClick={() => abrirModalEditar(bodega)}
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

    );
}
