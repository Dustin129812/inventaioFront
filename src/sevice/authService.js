export const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
};

const saveToken = (data) => {
    if (typeof window === "undefined") return;

    const token =
        data?.token ||
        data?.access_token ||
        data?.plainTextToken ||
        data?.data?.token;

    if (token) {
        localStorage.setItem("token", token);
        document.cookie = "isLoggedIn=true; path=/; max-age=86400; SameSite=Lax; Secure";
    } else {
        console.warn("Login exitoso, pero el backend no devolvió token.");
    }
};

const removeToken = () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem("token");
    document.cookie = "isLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
};

const getAuthHeaders = () => {
    const token = getToken();

    return {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...(token && { "Authorization": ` Bearer ${token}` }),
    };
};

const getBasicHeaders = () => {
    return {
        "Content-Type": "application/json",
        "Accept": "application/json",
    };
};

const parseJsonResponse = async (response) => {
    const text = await response.text();

    if (!text) {
        return {};
    }

    return JSON.parse(text);
};

export const loginRequest = async (email, password) => {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: getBasicHeaders(),
        credentials: "include",
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error("Error en login");
    }

    const data = await parseJsonResponse(response);

    saveToken(data);

    return data;
};

export const logoutRequest = async () => {
    await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
        headers: getAuthHeaders(),
    });

    removeToken();
};

export const meRequest = async () => {
    const res = await fetch(`${API_URL}/me`, {
        method: "GET",
        credentials: "include",
        headers: getAuthHeaders(),
    });

    if (!res.ok) {
        throw new Error("No autenticado");
    }

    return await parseJsonResponse(res);
};

export const register = async (data) => {
    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        credentials: "include",
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Error al registrar usuario");
    }

    return await parseJsonResponse(response);
};

export const updateUser = async (data, id) => {
    const response = await fetch(`${API_URL}/user/${id}`, {
        method: "POST",
        credentials: "include",
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Error al actualizar usuario");
    }

    return await parseJsonResponse(response);
};

export const roles = async () => {
    try {
        const response = await fetch(`${API_URL}/roles`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error(`Error al obtener los roles: ${response.status}`);
        }

        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};

export const getUsuarios = async () => {
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: "GET",
            credentials: "include",
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error(`Error al obtener los usuarios: ${response.status}`);
        }

        return await parseJsonResponse(response);
    } catch (error) {
        console.error(error);
        return [];
    }
};