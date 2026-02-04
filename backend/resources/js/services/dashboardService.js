import authAxios from './authService';

export const dashboardService = {
    // Get dashboard statistics
    getStats: () => {
        return authAxios.get('/dashboard/stats');
    },

    // Get recent transactions
    getRecentTransactions: (limit = 10) => {
        return authAxios.get('/dashboard/recent-transactions', { params: { limit } });
    },

    // Get warehouse stock distribution
    getWarehouseStock: () => {
        return authAxios.get('/dashboard/warehouse-stock');
    },

    // Get low stock items
    getLowStockItems: (limit = 10) => {
        return authAxios.get('/dashboard/low-stock-items', { params: { limit } });
    },
};
