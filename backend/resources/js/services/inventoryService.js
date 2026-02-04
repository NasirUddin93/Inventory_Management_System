import api from './api';

export const inventoryService = {
    // Stock Balance
    getStockBalance: (params = {}) => {
        return api.get('/stock-balance', { params });
    },

    getStockByItem: (itemId) => {
        return api.get(`/stock-balance/item/${itemId}`);
    },

    getStockByWarehouse: (warehouseId) => {
        return api.get(`/stock-balance/warehouse/${warehouseId}`);
    },

    // Stock Transfers
    getStockTransfers: (params = {}) => {
        return api.get('/stock-transfers', { params });
    },

    getStockTransfer: (id) => {
        return api.get(`/stock-transfers/${id}`);
    },

    createStockTransfer: (data) => {
        return api.post('/stock-transfers', data);
    },

    shipStockTransfer: (id) => {
        return api.post(`/stock-transfers/${id}/ship`);
    },

    receiveStockTransfer: (id, data) => {
        return api.post(`/stock-transfers/${id}/receive`, data);
    },

    // Stock Adjustments
    getStockAdjustments: (params = {}) => {
        return api.get('/stock-adjustments', { params });
    },

    getStockAdjustment: (id) => {
        return api.get(`/stock-adjustments/${id}`);
    },

    createStockAdjustment: (data) => {
        return api.post('/stock-adjustments', data);
    },

    approveStockAdjustment: (id) => {
        return api.post(`/stock-adjustments/${id}/approve`);
    },
};
