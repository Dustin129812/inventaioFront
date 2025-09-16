"use client";
import ProductoTable from "./productoTable";
import Layout from "@/layout/layout";

export default function Productos() {
    return (
        <Layout>
        <div>
            <h1>Productos</h1>
            <ProductoTable />
        </div>
        </Layout>
    );
}
