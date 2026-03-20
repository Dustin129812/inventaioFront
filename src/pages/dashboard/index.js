'use client';
import Layout from "@/layout/layout";
import React,{useEffect,useState} from "react";
import Movimiento from "./movimientos";

export default function Dashboard(){

    return(
        <Layout>
            <div>
                <Movimiento/>
            </div>
        </Layout>
    )
}