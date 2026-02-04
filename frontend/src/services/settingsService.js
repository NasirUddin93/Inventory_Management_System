import { authAxios } from './authService';

export const settingsService = {
    // Get all settings
    getSettings: async () => {
        const response = await authAxios.get('/settings');
        return response.data.data || response.data;
    },

    // Update company profile
    updateCompanyProfile: async (data) => {
        const response = await authAxios.put('/settings/company', data);
        return response.data.data || response.data;
    },

    // Update system settings
    updateSystemSettings: async (data) => {
        const response = await authAxios.put('/settings/system', data);
        return response.data.data || response.data;
    },
};
