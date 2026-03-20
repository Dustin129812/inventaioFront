"use client";
import ProductoTable from "./productoTable";
import Layout from "@/layout/layout";
import styles from "../../styles/text.module.css";

export default function Productos() {
    return (
        <Layout>
        <div>
            <h1 className={styles.titleXL}>Productos</h1>
            <ProductoTable />
        </div>
        </Layout>
    );
}
