"use client";
import Drawer from "../layout/Drawer";

export default function Layout({ children }) {
    return (
        <div>
            <Drawer />
            <main>{children}</main>
        </div>
    );
}