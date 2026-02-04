import { authAxios } from './authService';

export const salesService = {
    // Sales Orders
    getSalesOrders: async (params = {}) => {
        const response = await authAxios.get('/sales-orders', { params });
        // Handle paginated or non-paginated response
        const data = response.data.data;
        if (Array.isArray(data)) {
            return data;
        }
        return data?.data || [];
    },

    getSalesOrder: async (id) => {
        const response = await authAxios.get(`/sales-orders/${id}`);
        return response.data.data || response.data;
    },

    createSalesOrder: async (data) => {
        const response = await authAxios.post('/sales-orders', data);
        return response.data.data || response.data;
    },

    updateSalesOrder: async (id, data) => {
        const response = await authAxios.put(`/sales-orders/${id}`, data);
        return response.data.data || response.data;
    },

    approveSalesOrder: async (id) => {
        const response = await authAxios.post(`/sales-orders/${id}/approve`);
        return response.data.data || response.data;
    },

    deleteSalesOrder: async (id) => {
        const response = await authAxios.delete(`/sales-orders/${id}`);
        return response.data.data || response.data;
    },

    // Delivery Notes
    getDeliveryNotes: async (params = {}) => {
        const response = await authAxios.get('/delivery-notes', { params });
        // Handle paginated or non-paginated response
        const data = response.data.data;
        if (Array.isArray(data)) {
            return data;
        }
        return data?.data || [];
    },

    getDeliveryNote: async (id) => {
        const response = await authAxios.get(`/delivery-notes/${id}`);
        return response.data.data || response.data;
    },

    createDeliveryNote: async (data) => {
        const response = await authAxios.post('/delivery-notes', data);
        return response.data.data || response.data;
    },

    updateDeliveryNote: async (id, data) => {
        const response = await authAxios.put(`/delivery-notes/${id}`, data);
        return response.data.data || response.data;
    },

    deleteDeliveryNote: async (id) => {
        const response = await authAxios.delete(`/delivery-notes/${id}`);
        return response.data.data || response.data;
    },

    packDeliveryNote: async (id, data) => {
        const response = await authAxios.post(`/delivery-notes/${id}/pack`, data);
        return response.data.data || response.data;
    },
};
