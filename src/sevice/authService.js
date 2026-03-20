export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const loginRequest = async (email, password) => {

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error("Error en login");
    }
    return await response.json();
};

export const logoutRequest = async () => {

    await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
    });
};

export const meRequest = async () => {
    const res = await fetch(`${API_URL}/me`, {
        method: "GET",
        credentials: "include",
    });

    if (!res.ok) {
        throw new Error("No autenticado");
    }
    return await res.json();
};
export const register = async (data) => {
    const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        throw new Error('Error al registrar usuario')
    }
    return response
};
export const updateUser = async (data, id) => {
    const response = await fetch(`${API_URL}/user/${id}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        throw new Error('Error al actualizar usuario')
    }
    return response
};
export const roles = async () => {
    try {
        const response = await fetch(`${API_URL}/roles`, {
            method: 'GET',
            headers: {
            "Content-Type": "application/json"
        },
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error(`Error al obtener los roles: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
}
export const getUsuarios = async () => {
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error(`Error al obtener los roles: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
}