import { authAxios } from './authService';

export const inventoryService = {
    // Stock Balance
    getStockBalance: async (params = {}) => {
        const response = await authAxios.get('/stock-balances', { params });
        // Handle paginated or non-paginated response
        const data = response.data.data;
        if (Array.isArray(data)) {
            return data;
        }
        return data?.data || [];
    },

    getStockByItem: async (itemId) => {
        const response = await authAxios.get(`/stock-balances/item/${itemId}`);
        return response.data.data || response.data;
    },

    getStockByWarehouse: async (warehouseId) => {
        const response = await authAxios.get(`/stock-balances/warehouse/${warehouseId}`);
        return response.data.data || response.data;
    },

    // Stock Transfers
    getStockTransfers: async (params = {}) => {
        const response = await authAxios.get('/stock-transfers', { params });
        // Handle paginated or non-paginated response
        const data = response.data.data;
        if (Array.isArray(data)) {
            return data;
        }
        return data?.data || [];
    },

    getStockTransfer: async (id) => {
        const response = await authAxios.get(`/stock-transfers/${id}`);
        return response.data.data || response.data;
    },

    createStockTransfer: async (data) => {
        const response = await authAxios.post('/stock-transfers', data);
        return response.data.data || response.data;
    },

    updateStockTransfer: async (id, data) => {
        const response = await authAxios.put(`/stock-transfers/${id}`, data);
        return response.data.data || response.data;
    },

    deleteStockTransfer: async (id) => {
        const response = await authAxios.delete(`/stock-transfers/${id}`);
        return response.data.data || response.data;
    },

    shipStockTransfer: async (id) => {
        const response = await authAxios.post(`/stock-transfers/${id}/ship`);
        return response.data.data || response.data;
    },

    receiveStockTransfer: async (id, data) => {
        const response = await authAxios.post(`/stock-transfers/${id}/receive`, data);
        return response.data.data || response.data;
    },

    // Stock Adjustments
    getStockAdjustments: async (params = {}) => {
        const response = await authAxios.get('/stock-adjustments', { params });
        // Handle paginated or non-paginated response
        const data = response.data.data;
        if (Array.isArray(data)) {
            return data;
        }
        return data?.data || [];
    },

    getStockAdjustment: async (id) => {
        const response = await authAxios.get(`/stock-adjustments/${id}`);
        return response.data.data || response.data;
    },

    createStockAdjustment: async (data) => {
        const response = await authAxios.post('/stock-adjustments', data);
        return response.data.data || response.data;
    },

    updateStockAdjustment: async (id, data) => {
        const response = await authAxios.put(`/stock-adjustments/${id}`, data);
        return response.data.data || response.data;
    },

    deleteStockAdjustment: async (id) => {
        const response = await authAxios.delete(`/stock-adjustments/${id}`);
        return response.data.data || response.data;
    },

    approveStockAdjustment: async (id) => {
        const response = await authAxios.post(`/stock-adjustments/${id}/approve`);
        return response.data.data || response.data;
    },
};
