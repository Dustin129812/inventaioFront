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