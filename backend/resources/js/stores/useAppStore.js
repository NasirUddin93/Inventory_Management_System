import { create } from 'zustand';

export const useAppStore = create((set) => ({
    // Current Company
    currentCompany: null,
    companies: [],
    setCurrentCompany: (company) => set({ currentCompany: company }),
    setCompanies: (companies) => set({ companies }),

    // Language
    language: 'en',
    toggleLanguage: () => set((state) => ({ language: state.language === 'en' ? 'bn' : 'en' })),
    setLanguage: (lang) => set({ language: lang }),

    // Loading States
    isLoading: false,
    setLoading: (isLoading) => set({ isLoading }),

    // UI State
    sidebarOpen: true,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
