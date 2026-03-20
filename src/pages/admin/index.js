"use client";

import Layout from "@/layout/layout";
import styles from "../../styles/text.module.css";
import BodegaTable from "./bodegaTable";
import UserTable from "./userTable";

export default function Administrador() {
    return (
        <Layout>
        <div>
            <h1 className={styles.titleXL}>Bodegas</h1>
            <BodegaTable/>
        </div>
        <div>
            <UserTable/>
        </div>
        </Layout>
    );
}
