import { authAxios } from './authService';

export const masterService = {
    // Items
    getItems: async (params = {}) => {
        const response = await authAxios.get('/items', { params });
        return response.data.data || response.data;
    },

    getItem: async (id) => {
        const response = await authAxios.get(`/items/${id}`);
        return response.data.data || response.data;
    },

    createItem: async (data) => {
        const response = await authAxios.post('/items', data);
        return response.data.data || response.data;
    },

    updateItem: async (id, data) => {
        const response = await authAxios.put(`/items/${id}`, data);
        return response.data.data || response.data;
    },

    deleteItem: async (id) => {
        const response = await authAxios.delete(`/items/${id}`);
        return response.data.data || response.data;
    },

    // Categories
    getCategories: async (params = {}) => {
        const response = await authAxios.get('/categories', { params });
        return response.data.data || response.data;
    },

    getCategory: async (id) => {
        const response = await authAxios.get(`/categories/${id}`);
        return response.data.data || response.data;
    },

    createCategory: async (data) => {
        const response = await authAxios.post('/categories', data);
        return response.data.data || response.data;
    },

    updateCategory: async (id, data) => {
        const response = await authAxios.put(`/categories/${id}`, data);
        return response.data.data || response.data;
    },

    deleteCategory: async (id) => {
        const response = await authAxios.delete(`/categories/${id}`);
        return response.data.data || response.data;
    },

    // Warehouses
    getWarehouses: async (params = {}) => {
        const response = await authAxios.get('/warehouses', { params });
        return response.data.data || response.data;
    },

    getWarehouse: async (id) => {
        const response = await authAxios.get(`/warehouses/${id}`);
        return response.data.data || response.data;
    },

    createWarehouse: async (data) => {
        const response = await authAxios.post('/warehouses', data);
        return response.data.data || response.data;
    },

    updateWarehouse: async (id, data) => {
        const response = await authAxios.put(`/warehouses/${id}`, data);
        return response.data.data || response.data;
    },

    deleteWarehouse: async (id) => {
        const response = await authAxios.delete(`/warehouses/${id}`);
        return response.data.data || response.data;
    },

    // Suppliers
    getSuppliers: async (params = {}) => {
        const response = await authAxios.get('/suppliers', { params });
        return response.data.data || response.data;
    },

    getSupplier: async (id) => {
        const response = await authAxios.get(`/suppliers/${id}`);
        return response.data.data || response.data;
    },

    createSupplier: async (data) => {
        const response = await authAxios.post('/suppliers', data);
        return response.data.data || response.data;
    },

    updateSupplier: async (id, data) => {
        const response = await authAxios.put(`/suppliers/${id}`, data);
        return response.data.data || response.data;
    },

    deleteSupplier: async (id) => {
        const response = await authAxios.delete(`/suppliers/${id}`);
        return response.data.data || response.data;
    },

    // Customers
    getCustomers: async (params = {}) => {
        const response = await authAxios.get('/customers', { params });
        return response.data.data || response.data;
    },

    getCustomer: async (id) => {
        const response = await authAxios.get(`/customers/${id}`);
        return response.data.data || response.data;
    },

    createCustomer: async (data) => {
        const response = await authAxios.post('/customers', data);
        return response.data.data || response.data;
    },

    updateCustomer: async (id, data) => {
        const response = await authAxios.put(`/customers/${id}`, data);
        return response.data.data || response.data;
    },

    deleteCustomer: async (id) => {
        const response = await authAxios.delete(`/customers/${id}`);
        return response.data.data || response.data;
    },

    // Users
    getUsers: async (params = {}) => {
        const response = await authAxios.get('/users', { params });
        return response.data.data || response.data;
    },

    getUser: async (id) => {
        const response = await authAxios.get(`/users/${id}`);
        return response.data.data || response.data;
    },

    createUser: async (data) => {
        const response = await authAxios.post('/users', data);
        return response.data.data || response.data;
    },

    updateUser: async (id, data) => {
        const response = await authAxios.put(`/users/${id}`, data);
        return response.data.data || response.data;
    },

    deleteUser: async (id) => {
        const response = await authAxios.delete(`/users/${id}`);
        return response.data.data || response.data;
    },

    // Audit Logs
    getAuditLogs: async (params = {}) => {
        const response = await authAxios.get('/audit-logs', { params });
        return response.data.data || response.data;
    },
};
