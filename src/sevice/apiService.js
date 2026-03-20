export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getProductos = async () => {
    try {
        const response = await fetch(`${API_URL}/productos`, {
            method: 'GET',
            credentials: 'include', // envia las cookies 
        });

        if (!response.ok) {
            throw new Error(`Error al obtener productos: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return []; // Devuelve un arreglo vacío si hay error
    }
}; 

export const postProducto = async (data) => {
    try {
        const response = await fetch(`${API_URL}/producto`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })

        if (!response.ok) {
            throw new Error("Error al registrar el producto");
        }

        return response.json();
    } catch (error) {
        console.error(error)
    }
};

export const updateProducto = async (data,id) => {
    try {
        const response = await fetch(`${API_URL}/producto/${id}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })

        if (!response.ok) {
            throw new Error("Error al actualizar Producto");
        }

        return response.json();
    } catch (error) {
        console.error(error)
    }
};

export const deleteProducto = async (id) => { 
    try {
        const response = await fetch(`${API_URL}/producto/${id}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Error al eliminar el Producto");
        }

        return await response.json();
    } catch (error) {
        console.error("Error en deleteProducto:", error);
        throw error; 
    }
}

export const postIngresos = async (data) => {
    const response = await fetch(`${API_URL}/ingresos`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Error al registrar el envío");
    }

    return response.json();
};

export const postEnvios = async (data) => {
    const response = await fetch(`${API_URL}/envios`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Error al registrar el envío");
    }

    return response.json();
};

export const getIngresos = async () => {
    try {
        const response = await fetch(`${API_URL}/ingresos`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error(`Error al obtener los ingresos: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
};

export const getEnvios = async () => {
    try {
        const response = await fetch(`${API_URL}/envios`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error(`Error al obtener los envios: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
};

export const expoExcel = async (data) => {
    try {
        const response = await fetch(`${API_URL}/expoExcel?tipo=${data.tipo}&fechaInicio=${data.fechaInicio}&fechaFin=${data.fechaFin}`, {
            method: 'GET',
            credentials: 'include', // si necesitas cookies
        });

        if (!response.ok) {
            throw new Error(`Error en la descarga: ${response.status}`);
        }

        // Crear blob y descargar automáticamente
        const blob = await response.blob();
        const downloadUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = `reporte_${data.tipo || 'excel'}.xlsx`;
        document.body.appendChild(a);
        a.click(); // esto dispara la descarga
        a.remove();
        window.URL.revokeObjectURL(downloadUrl);

    } catch (error) {
        console.error("Error al generar el reporte:", error);
        alert("No se pudo generar el reporte. Revisa la conexión o el servidor.");
    }
};

export const ImportExcel = async (file) => {
    try {
        const formData = new FormData();
        formData.append('import_file', file); // 'import_file' es el nombre que espera Laravel

        const response = await fetch(`${API_URL}/import-excel`, {
            method: 'POST',
            credentials: 'include', // si necesitas cookies/autenticación
            body: formData, // NO usar JSON.stringify
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Error al importar Excel');
        }

        const data = await response.json();
        return data; // { message: 'Importación exitosa' }

    } catch (error) {
        console.error('Error al importar Excel:', error);
        throw error;
    }
};

export const getBodegas = async () => {
    try {
        const response = await fetch(`${API_URL}/bodegas`, {
            method: 'GET',
            credentials: 'include'
        })

        if (!response.ok) {
            throw new Error(`Error al cargar las bodegas: ${response.status}`)
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error(error);
        return [];
    }

};

export const postBodega = async (data) => {
    try {
        const response = await fetch(`${API_URL}/bodega`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })

        if (!response.ok) {
            throw new Error("Error al registrar la bodega");
        }

        return response.json();
    } catch (error) {
        console.error(error)
    }
};

export const updateBodega = async (data,id) => {
    try {
        const response = await fetch(`${API_URL}/bodega/${id}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })

        if (!response.ok) {
            throw new Error("Error al actualozar la bodega");
        }

        return response.json();
    } catch (error) {
        console.error(error)
    }
};

export const deleteBodega = async (id) => { 
    try {
        const response = await fetch(`${API_URL}/bodega/delete/${id}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Error al eliminar la bodega");
        }

        return await response.json();
    } catch (error) {
        console.error("Error en deleteBodega:", error);
        throw error; 
    }
};

export const getkardex=async(inicio,fin,userId)=>{
    try {
        const response = await fetch(`${API_URL}/kardex/${inicio}/${fin}/${userId}`, {
            method: 'GET',
            credentials: 'include'
        })

        if (!response.ok) {
            throw new Error(`Error al cargar los movimientos: ${response.status}`)
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error(error);
        return [];
    }
}