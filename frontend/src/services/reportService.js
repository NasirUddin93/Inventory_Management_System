import { authAxios } from './authService';

export const reportService = {
    // Stock Reports
    getStockSummary: async (params = {}) => {
        const response = await authAxios.get('/reports/stock-summary', { params });
        return response.data.data || response.data;
    },

    getStockByWarehouse: async (params = {}) => {
        const response = await authAxios.get('/reports/stock-by-warehouse', { params });
        return response.data.data || response.data;
    },

    getLowStock: async (params = {}) => {
        const response = await authAxios.get('/reports/low-stock', { params });
        return response.data.data || response.data;
    },

    getStockMovement: async (params = {}) => {
        const response = await authAxios.get('/reports/stock-movement', { params });
        return response.data.data || response.data;
    },

    // Purchase & Sales Analytics
    getPurchaseAnalytics: async (params = {}) => {
        const response = await authAxios.get('/reports/purchase-analytics', { params });
        return response.data.data || response.data;
    },

    getSalesAnalytics: async (params = {}) => {
        const response = await authAxios.get('/reports/sales-analytics', { params });
        return response.data.data || response.data;
    },

    // VAT & Financial
    getVatSummary: async (params = {}) => {
        const response = await authAxios.get('/reports/vat-summary', { params });
        return response.data.data || response.data;
    },

    getInventoryValuation: async (params = {}) => {
        const response = await authAxios.get('/reports/inventory-valuation', { params });
        return response.data.data || response.data;
    },

    // Dashboard KPIs
    getDashboardKpis: async (params = {}) => {
        const response = await authAxios.get('/reports/dashboard-kpis', { params });
        return response.data.data || response.data;
    },

    // Advanced Reports
    getExpiryReport: async (params = {}) => {
        const response = await authAxios.get('/reports/expiry', { params });
        return response.data.data || response.data;
    },

    getSupplierPerformance: async (params = {}) => {
        const response = await authAxios.get('/reports/supplier-performance', { params });
        return response.data.data || response.data;
    },
};
