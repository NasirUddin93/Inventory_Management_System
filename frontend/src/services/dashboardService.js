import authAxios from './authService';

export const dashboardService = {
    // Get dashboard statistics
    getStats: async () => {
        const response = await authAxios.get('/dashboard/stats');
        return response.data;
    },

    // Get recent transactions
    getRecentTransactions: async (limit = 10) => {
        const response = await authAxios.get('/dashboard/recent-transactions', { params: { limit } });
        return response.data;
    },

    // Get warehouse stock distribution
    getWarehouseStock: async () => {
        const response = await authAxios.get('/dashboard/warehouse-stock');
        return response.data;
    },

    // Get low stock items
    getLowStockItems: async (limit = 10) => {
        const response = await authAxios.get('/dashboard/low-stock-items', { params: { limit } });
        return response.data;
    },
};
