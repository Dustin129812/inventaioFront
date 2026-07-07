export const API_URL = process.env.NEXT_PUBLIC_API_URL;


const getToken = () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
};


const getAuthHeaders = () => {
    const token = getToken();


    return {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
    };
};


const getFormDataHeaders = () => {
    const token = getToken();


    return {
        "Accept": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
    };
};


const parseJsonResponse = async (response) => {
    const text = await response.text();


    if (!text) {
        return {};
    }


    return JSON.parse(text);
};


export const getProductos = async () => {
    try {
        const response = await fetch(`${API_URL}/productos`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error(`Error al obtener productos: ${response.status}`);
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};


export const postProducto = async (data) => {
    try {
        const response = await fetch(`${API_URL}/producto`, {
            method: "POST",
            credentials: "include",
            headers: getAuthHeaders(),
            body: JSON.stringify(data),
        });


        if (!response.ok) {
            throw new Error("Error al registrar el producto");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
    }
};


export const updateProducto = async (data, id) => {
    try {
        const response = await fetch(`${API_URL}/producto/${id}`, {
            method: "POST",
            credentials: "include",
            headers: getAuthHeaders(),
            body: JSON.stringify(data),
        });


        if (!response.ok) {
            throw new Error("Error al actualizar Producto");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
    }
};


export const deleteProducto = async (id) => {
    try {
        const response = await fetch(`${API_URL}/producto/${id}`, {
            method: "DELETE",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error("Error al eliminar el Producto");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error("Error en deleteProducto:", error);
        throw error;
    }
};


export const postIngresos = async (data) => {
    const response = await fetch(`${API_URL}/ingresos`, {
        method: "POST",
        credentials: "include",
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });


    if (!response.ok) {
        throw new Error("Error al registrar el ingreso");
    }


    return await parseJsonResponse(response);
};


export const postEnvios = async (data) => {
    const response = await fetch(`${API_URL}/envios`, {
        method: "POST",
        credentials: "include",
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });


    if (!response.ok) {
        throw new Error("Error al registrar el envío");
    }


    return await parseJsonResponse(response);
};


export const getIngresos = async () => {
    try {
        const response = await fetch(`${API_URL}/ingresos`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error(`Error al obtener los ingresos: ${response.status}`);
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};


export const getEnvios = async () => {
    try {
        const response = await fetch(`${API_URL}/envios`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error(`Error al obtener los envios: ${response.status}`);
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};


export const expoExcel = async (data) => {
    try {
        const response = await fetch(
            `${API_URL}/expoExcel?tipo=${data.tipo}&fechaInicio=${data.fechaInicio}&fechaFin=${data.fechaFin}`,
            {
                method: "GET",
                credentials: "include",
                headers: getFormDataHeaders(),
            }
        );


        if (!response.ok) {
            throw new Error(`Error en la descarga: ${response.status}`);
        }


        const blob = await response.blob();
        const downloadUrl = window.URL.createObjectURL(blob);


        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `reporte_${data.tipo || "excel"}.xlsx`;


        document.body.appendChild(a);
        a.click();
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
        formData.append("import_file", file);


        const response = await fetch(`${API_URL}/import-excel`, {
            method: "POST",
            credentials: "include",
            headers: getFormDataHeaders(),
            body: formData,
        });


        if (!response.ok) {
            const errorData = await parseJsonResponse(response);
            throw new Error(errorData.error || "Error al importar Excel");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error("Error al importar Excel:", error);
        throw error;
    }
};


export const getBodegas = async () => {
    try {
        const response = await fetch(`${API_URL}/bodegas`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error(`Error al cargar las bodegas: ${response.status}`);
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};


export const postBodega = async (data) => {
    try {
        const response = await fetch(`${API_URL}/bodega`, {
            method: "POST",
            credentials: "include",
            headers: getAuthHeaders(),
            body: JSON.stringify(data),
        });


        if (!response.ok) {
            throw new Error("Error al registrar la bodega");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
    }
};


export const updateBodega = async (data, id) => {
    try {
        const response = await fetch(`${API_URL}/bodega/${id}`, {
            method: "POST",
            credentials: "include",
            headers: getAuthHeaders(),
            body: JSON.stringify(data),
        });


        if (!response.ok) {
            throw new Error("Error al actualizar la bodega");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
    }
};


export const deleteBodega = async (id) => {
    try {
        const response = await fetch(`${API_URL}/bodega/delete/${id}`, {
            method: "DELETE",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error("Error al eliminar la bodega");
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error("Error en deleteBodega:", error);
        throw error;
    }
};


export const getkardex = async (inicio, fin, userId) => {
    try {
        const response = await fetch(`${API_URL}/kardex/${inicio}/${fin}/${userId}`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });


        if (!response.ok) {
            throw new Error(`Error al cargar los movimientos: ${response.status}`);
        }


        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};

