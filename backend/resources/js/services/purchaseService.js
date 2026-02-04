import authAxios from './authService';

export const purchaseService = {
    // Purchase Orders
    getPurchaseOrders: (params = {}) => {
        return authAxios.get('/purchase-orders', { params });
    },

    getPurchaseOrder: (id) => {
        return authAxios.get(`/purchase-orders/${id}`);
    },

    createPurchaseOrder: (data) => {
        return authAxios.post('/purchase-orders', data);
    },

    updatePurchaseOrder: (id, data) => {
        return authAxios.put(`/purchase-orders/${id}`, data);
    },

    approvePurchaseOrder: (id) => {
        return authAxios.post(`/purchase-orders/${id}/approve`);
    },

    deletePurchaseOrder: (id) => {
        return authAxios.delete(`/purchase-orders/${id}`);
    },

    // GRN (Goods Receive Notes)
    getGrns: (params = {}) => {
        return authAxios.get('/goods-receive-notes', { params });
    },

    getGrn: (id) => {
        return authAxios.get(`/goods-receive-notes/${id}`);
    },

    createGrn: (data) => {
        return authAxios.post('/goods-receive-notes', data);
    },

    receiveGrnItem: (grnId, data) => {
        return authAxios.post(`/goods-receive-notes/${grnId}/receive`, data);
    },
};
