import { create } from 'zustand';

export const useInventoryStore = create((set, get) => ({
    // Stock Balance
    stockBalance: [],
    setStockBalance: (stockBalance) => set({ stockBalance }),

    // Filters
    filters: {
        warehouse: null,
        category: null,
        item: null,
        search: '',
    },
    setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
    clearFilters: () => set({ filters: { warehouse: null, category: null, item: null, search: '' } }),

    // Selected Items
    selectedItems: [],
    toggleItem: (itemId) => set((state) => ({
        selectedItems: state.selectedItems.includes(itemId)
            ? state.selectedItems.filter(id => id !== itemId)
            : [...state.selectedItems, itemId]
    })),
    clearSelection: () => set({ selectedItems: [] }),
}));
