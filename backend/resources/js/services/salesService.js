import api from './api';

export const salesService = {
    // Sales Orders
    getSalesOrders: (params = {}) => {
        return api.get('/sales-orders', { params });
    },

    getSalesOrder: (id) => {
        return api.get(`/sales-orders/${id}`);
    },

    createSalesOrder: (data) => {
        return api.post('/sales-orders', data);
    },

    updateSalesOrder: (id, data) => {
        return api.put(`/sales-orders/${id}`, data);
    },

    approveSalesOrder: (id) => {
        return api.post(`/sales-orders/${id}/approve`);
    },

    deleteSalesOrder: (id) => {
        return api.delete(`/sales-orders/${id}`);
    },

    // Delivery Notes
    getDeliveryNotes: (params = {}) => {
        return api.get('/delivery-notes', { params });
    },

    getDeliveryNote: (id) => {
        return api.get(`/delivery-notes/${id}`);
    },

    createDeliveryNote: (data) => {
        return api.post('/delivery-notes', data);
    },

    packDeliveryNote: (id, data) => {
        return api.post(`/delivery-notes/${id}/pack`, data);
    },
};
