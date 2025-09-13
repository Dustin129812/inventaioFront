import React, { useEffect, useState } from "react";
import { getProductos } from "../../sevice/apiService";
import styles from "../../styles/table.module.css";

export default function ProductoTable() {
    const [productos, setProductos] = useState([]);
    const [filtredProductos, setFilteredProductos] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // 👈 cantidad de filas por página


useEffect(() => {
    fetchProductos();
}, []);

    const fetchProductos = async () => {
        const data = await getProductos();
        setProductos(data);
        setFilteredProductos(data);
};

    const handleSearch = (e) => {
    setSearch(e.target.value);
     setCurrentPage(1); // 👈 resetear a la primera página al buscar
    const filtered = productos.filter((producto) =>
        producto.nombre.toLowerCase().includes(e.target.value.toLowerCase())||
        producto.codigo.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredProductos(filtered);
    };
  // Calcular los productos que se van a mostrar según la página
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filtredProductos.slice(indexOfFirstItem, indexOfLastItem);

  // Total de páginas
    const totalPages = Math.ceil(filtredProductos.length / itemsPerPage);


return (
    <div className={styles.container}>
        <input
        type="text"
        placeholder="Buscar producto"
        value={search}
        onChange={handleSearch}
        className={styles.searchInput}
        />

        <h2 className={styles.title}>Lista de Productos</h2>

        <table className={styles.table}>
        <thead className={styles.thead}>
            <tr>
            <th className={styles.th}>Item</th>
            <th className={styles.th}>Producto</th>
            <th className={styles.th}>Código</th>
            <th className={styles.th}>Cantidad</th>
            </tr>
        </thead>

        <tbody>
            {currentItems.map((producto, index) => (
            <tr
                key={producto.id}
                className={`${index % 2 === 0 ? styles.trEven : ""} ${
                styles.trHover
                }`}
            >
                <td className={styles.td}>{producto.item}</td>
                <td className={styles.td}>{producto.nombre}</td>
                <td className={styles.td}>{producto.codigo}</td>
                <td className={styles.td}>{producto.cantidad}</td>
            </tr>
            ))}
        </tbody>
        </table>

      {/* Controles de paginación */}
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
    );
}
