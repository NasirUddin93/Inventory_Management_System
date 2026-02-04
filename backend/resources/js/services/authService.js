import axios from 'axios';
import { useAuthStore } from '../stores/useAuthStore';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Create axios instance
export const authAxios = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
});

// Add request interceptor to attach token
authAxios.interceptors.request.use(
    (config) => {
        const { token } = useAuthStore.getState();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add response interceptor to handle 401
authAxios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear auth and redirect to login
            useAuthStore.setState({
                user: null,
                token: null,
                isAuthenticated: false,
                permissions: [],
            });
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth service methods
export const authService = {
    login: async (email, password) => {
        try {
            const response = await authAxios.post('/auth/login', { email, password });
            if (response.data.success) {
                const { user, token } = response.data.data;
                useAuthStore.getState().setAuth(user, token);
                return { success: true, user, token };
            }
            return { success: false, message: response.data.message };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    },

    logout: async () => {
        try {
            await authAxios.post('/auth/logout');
            useAuthStore.getState().clearAuth();
            return { success: true };
        } catch (error) {
            useAuthStore.getState().clearAuth();
            return { success: true };
        }
    },

    me: async () => {
        try {
            const response = await authAxios.get('/auth/me');
            if (response.data.success) {
                return response.data.data;
            }
            return null;
        } catch (error) {
            return null;
        }
    },
};

export default authAxios;
