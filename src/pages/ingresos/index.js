"use client";
import React, { useState, useEffect, useMemo } from "react";
import FormIngresos from "./formingresos";
import { getIngresos } from "@/sevice/apiService";
import styles from "../../styles/table.module.css";
import Layout from "@/layout/layout";

export default function IngresosPage() {
  const [showModal, setShowModal] = useState(false);
  const [ingresos, setIngresos] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    const data = await getIngresos();
    setIngresos(data);
  };

  const rows = useMemo(() => {
    // Creamos una lista donde cada objeto es una fila de la tabla (Ingreso + Producto)
    const allRows = ingresos.flatMap((ingreso) =>
      ingreso.productos.map((producto) => ({
        ...producto,
        ingresoId: ingreso.id,
        fecha_ingreso: ingreso.fecha_ingreso,
        cantidad: producto.pivot?.cantidad || 0,
      }))
    );

    if (!search) return allRows;

    const lowerSearch = search.toLowerCase();
    return allRows.filter((row) => 
      row.nombre.toLowerCase().includes(lowerSearch) ||
      row.codigo.toLowerCase().includes(lowerSearch) ||
      (row.fecha_ingreso && row.fecha_ingreso.toLowerCase().includes(lowerSearch))
    );
  }, [ingresos, search]);

  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const currentItems = rows.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div>
      {showModal && <FormIngresos onClose={() => setShowModal(false)} />}
      <Layout>
        <div className={styles.container}>
          <button className={styles.button} onClick={() => setShowModal(true)}>
            +Agregar nuevo Ingreso
          </button>

          <div className={styles.filterContainer}>
            <input
              type="text"
              placeholder="Buscar por nombre, código o fecha..."
              value={search}
              onChange={handleSearch}
              className={styles.searchInput}
            />
          </div>

          <h2 className={styles.title}>Lista de Ingresos</h2>

          <table className={styles.table}>
            <thead className={styles.thead}>
              <tr>
                <th className={styles.th}>ID</th>
                <th className={styles.th}>Fecha de ingreso</th>
                <th className={styles.th}>Productos</th>
                <th className={styles.th}>Código</th>
                <th className={styles.th}>Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((row, index) => (
                <tr
                  key={`${row.ingresoId}-${row.id}-${index}`}
                  className={`${index % 2 === 0 ? styles.trEven : ""} ${styles.trHover}`}
                >
                  <td className={styles.td}>{row.ingresoId}</td>
                  <td className={styles.td}>{row.fecha_ingreso ?? "Sin fecha"}</td>
                  <td className={styles.td}>{row.nombre}</td>
                  <td className={styles.td}>{row.codigo}</td>
                  <td className={styles.td}>{row.cantidad}</td>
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
              Página {currentPage} de {totalPages || 1}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className={styles.pageButton}
            >
              Siguiente ➡
            </button>
          </div>
        </div>
      </Layout>
    </div>
  );
}