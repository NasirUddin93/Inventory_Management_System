import api from './api';

export const masterService = {
    // Items
    getItems: (params = {}) => {
        return api.get('/items', { params });
    },

    getItem: (id) => {
        return api.get(`/items/${id}`);
    },

    createItem: (data) => {
        return api.post('/items', data);
    },

    updateItem: (id, data) => {
        return api.put(`/items/${id}`, data);
    },

    deleteItem: (id) => {
        return api.delete(`/items/${id}`);
    },

    // Warehouses
    getWarehouses: (params = {}) => {
        return api.get('/warehouses', { params });
    },

    getWarehouse: (id) => {
        return api.get(`/warehouses/${id}`);
    },

    createWarehouse: (data) => {
        return api.post('/warehouses', data);
    },

    updateWarehouse: (id, data) => {
        return api.put(`/warehouses/${id}`, data);
    },

    // Suppliers
    getSuppliers: (params = {}) => {
        return api.get('/suppliers', { params });
    },

    getSupplier: (id) => {
        return api.get(`/suppliers/${id}`);
    },

    createSupplier: (data) => {
        return api.post('/suppliers', data);
    },

    updateSupplier: (id, data) => {
        return api.put(`/suppliers/${id}`, data);
    },

    // Customers
    getCustomers: (params = {}) => {
        return api.get('/customers', { params });
    },

    getCustomer: (id) => {
        return api.get(`/customers/${id}`);
    },

    createCustomer: (data) => {
        return api.post('/customers', data);
    },

    updateCustomer: (id, data) => {
        return api.put(`/customers/${id}`, data);
    },
};
