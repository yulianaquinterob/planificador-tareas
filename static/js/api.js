const API_BASE_URL = 'https://flujo-backend-production.up.railway.app/api';


async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const isAuthEndpoint = endpoint.startsWith('/auth/');

    if (!token && !isAuthEndpoint) {
        window.location.href = './index.html';
        return null;
    }

    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        ...options,
        headers
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (response.status === 401 && !isAuthEndpoint) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = './index.html';
        return null;
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || 'Error en la petición al servidor');
    }

    if (response.status === 204) return null;
    return response.json();
}