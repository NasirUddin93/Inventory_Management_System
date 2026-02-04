import authAxios from './authService';

export const purchaseService = {
    // Purchase Orders
    getPurchaseOrders: async (params = {}) => {
        const response = await authAxios.get('/purchase-orders', { params });
        return response.data.data || response.data;
    },

    getPurchaseOrder: async (id) => {
        const response = await authAxios.get(`/purchase-orders/${id}`);
        return response.data.data || response.data;
    },

    createPurchaseOrder: async (data) => {
        const response = await authAxios.post('/purchase-orders', data);
        return response.data.data || response.data;
    },

    updatePurchaseOrder: async (id, data) => {
        const response = await authAxios.put(`/purchase-orders/${id}`, data);
        return response.data.data || response.data;
    },

    approvePurchaseOrder: async (id) => {
        const response = await authAxios.post(`/purchase-orders/${id}/approve`);
        return response.data.data || response.data;
    },

    deletePurchaseOrder: async (id) => {
        const response = await authAxios.delete(`/purchase-orders/${id}`);
        return response.data.data || response.data;
    },

    // Master Data
    getSuppliers: async (params = {}) => {
        try {
            const response = await authAxios.get('/suppliers', { params });
            console.log('Suppliers API response:', response);
            return response.data?.data || response.data || [];
        } catch (error) {
            console.error('Error fetching suppliers:', error);
            throw error;
        }
    },

    getWarehouses: async (params = {}) => {
        try {
            const response = await authAxios.get('/warehouses', { params });
            console.log('Warehouses API response:', response);
            return response.data?.data || response.data || [];
        } catch (error) {
            console.error('Error fetching warehouses:', error);
            throw error;
        }
    },

    getItems: async (params = {}) => {
        try {
            const response = await authAxios.get('/items', { params });
            console.log('Items API response:', response);
            return response.data?.data || response.data || [];
        } catch (error) {
            console.error('Error fetching items:', error);
            throw error;
        }
    },

    // GRN (Goods Receive Notes)
    getGrns: async (params = {}) => {
        const response = await authAxios.get('/goods-receive-notes', { params });
        return response.data.data || response.data;
    },

    getGrn: async (id) => {
        const response = await authAxios.get(`/goods-receive-notes/${id}`);
        return response.data.data || response.data;
    },

    createGrn: async (data) => {
        const response = await authAxios.post('/goods-receive-notes', data);
        return response.data.data || response.data;
    },

    receiveGrnItem: async (grnId, data) => {
        const response = await authAxios.post(`/goods-receive-notes/${grnId}/receive-item`, data);
        return response.data.data || response.data;
    },
};
