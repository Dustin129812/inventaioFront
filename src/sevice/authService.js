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
