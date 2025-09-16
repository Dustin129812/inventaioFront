"use client";
import React, { useState,useEffect } from "react";
import { getProductos,postIngresos } from "@/sevice/apiService";
import styles from "../../styles/form.module.css";


export default function FormIngresos({ onClose }){
const [data,setData]=useState({
    fecha_ingreso:"",
    productos:[],
});
const [producto,setProducto]=useState([]);
const [search, setSearch] = useState("");

useEffect(()=>{
    fetchProductos();
},[])
const fetchProductos=async()=>{
    try{
        const response=await getProductos();
        setProducto(response);
    }catch(error){
        console.error("Error al obtener productos:",error);
    }
}
const handleChange = (event) => {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
};
const handleProductoChange=(index,event)=>{
    const { name, value } = event.target;
    const newProductos = [...data.productos];
    newProductos[index][name] = value;
    setData({ ...data, productos: newProductos });
}
const agregarProducto=()=>{
    const nuevo = { id: Date.now(), nombre: "", cantidad: 0};
    setData({ ...data, productos: [...data.productos, nuevo] });
}

const abastecer=async()=>{
const response=await postIngresos(data);

}
const eliminarProducto = (index) => {
    const nuevos = data.productos.filter((_, i) => i !== index);
    setData({ ...data, productos: nuevos });
};


// Productos filtrados
const filteredProductos = producto.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    p.codigo?.toLowerCase().includes(search.toLowerCase()) // si tienes código
);

return (
    <div className={styles.modal}>
        <div className={styles.modalContent}>
              {/* Botón cerrar */}
        <button className={styles.btnClose} onClick={onClose}>
            ❌
        </button>
        <h2>Registrar Ingreso</h2>

        {/* Fecha */}
        <input
            type="date"
            name="fecha_ingreso"
            value={data.fecha_ingreso}
            onChange={handleChange}
        />
<br/>
        <input
            type="text"
            placeholder="Filtrar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
        />
        {/* Tabla de productos */}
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
                <td>
                    <select
                        name="producto_id"
                        value={prod.producto_id}
                        onChange={(e) => handleProductoChange(index, e)}
                    >
                        <option value="">-- Seleccionar --</option>
                        {filteredProductos.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.nombre}
                        </option>
                        ))}
                    </select>
                </td>
                <td>
                    <input
                    type="number"
                    name="cantidad"
                    value={prod.cantidad}
                    onChange={(e) => handleProductoChange(index, e)}
                    />
                </td>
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

        <button onClick={agregarProducto} className={styles.btnAdd}>
            + Agregar producto
        </button>

        <button onClick={()=>{abastecer();onClose();}} className={styles.btnSave}>
            Guardar Ingreso
        </button>
        </div>
    </div>
);
}

