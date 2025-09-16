"use client";
import React, { useState,useEffect } from "react";
import FormIngresos from "./formingresos";
import { getIngresos } from "@/sevice/apiService";
import styles from "../../styles/table.module.css";
import Layout from "@/layout/layout";

export default function IngresosPage() {
  const [showModal, setShowModal] = useState(false);
  const [Ingresos, setIngresos] = useState([]);
  const [filtredIngresos, setFilteredIngresos] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; //cantidad de filas por página

  useEffect(() => {
      fetchProductos();
  }, []);
  
      const fetchProductos = async () => {
          const data = await getIngresos();
          setIngresos(data);
          setFilteredIngresos(data);
  };
  
  const handleSearch = (e) => {
  const value = e.target.value.toLowerCase();
  setSearch(value);
  setCurrentPage(1); // resetear a la primera página al buscar

  const filtered = Ingresos.filter((ingreso) => {
    // ✅ verificar por fecha_ingreso
    const matchFecha = ingreso.fecha_ingreso
      ? ingreso.fecha_ingreso.toLowerCase().includes(value)
      : false;

    // ✅ verificar en los productos
    const matchProducto = ingreso.productos.some(
      (p) =>
        p.nombre.toLowerCase().includes(value) ||
        p.codigo.toLowerCase().includes(value)
    );

    return matchFecha || matchProducto;
  });

  setFilteredIngresos(filtered);
};
    // Calcular los productos que se van a mostrar según la página
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = filtredIngresos.slice(indexOfFirstItem, indexOfLastItem);
  
    // Total de páginas
      const totalPages = Math.ceil(filtredIngresos.length / itemsPerPage);
  

  return (
    <Layout>
      <div>
    <div>
      <button onClick={() => setShowModal(true)}>
        Abrir modal de ingreso
      </button>

      {showModal && (
        <FormIngresos onClose={() => setShowModal(false)} />
      )}
    </div>
    <div className={styles.container}>
        <input
        type="text"
        placeholder="Buscar producto"
        value={search}
        onChange={handleSearch}
        className={styles.searchInput}
        />
        
        <input
        type="date"
        placeholder="buscar por fecha de ingreso"
        value={search}
        onChange={handleSearch}
        className={styles.searchInput}
        />

        <h2 className={styles.title}>Lista de Ingresos</h2>

        <table className={styles.table}>
        <thead className={styles.thead}>
            <tr>
            <th className={styles.th}>ID</th>
            <th className={styles.th}>fecha de ingreso</th>
            <th className={styles.th}>Productos</th>
            <th className={styles.th}>Código</th>
            <th className={styles.th}>Cantidad</th>
            </tr>
        </thead>

        <tbody>
  {currentItems.map((ingreso, index) =>
    ingreso.productos.map((producto, i) => (
      <tr
        key={`${ingreso.id}-${producto.id}-${i}`}
        className={`${index % 2 === 0 ? styles.trEven : ""} ${styles.trHover}`}
      > 
        <td className={styles.td}>{ingreso.id}</td>
        <td className={styles.td}>{ingreso.fecha_ingreso ?? "Sin fecha"}</td>
        <td className={styles.td}>{producto.nombre}</td>
        <td className={styles.td}>{producto.codigo}</td>
        <td className={styles.td}>{producto.pivot.cantidad}</td>
      </tr>
    ))
  )}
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
    </Layout>
    
  );
}
