import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            permissions: [],
            isAuthenticated: false,

            setAuth: (user, token) => set({ user, token, isAuthenticated: true, permissions: user.permissions || [] }),
            
            clearAuth: () => set({ user: null, token: null, isAuthenticated: false, permissions: [] }),
            
            hasPermission: (permission) => {
                const state = useAuthStore.getState();
                return state.permissions.includes(permission);
            },
        }),
        {
            name: 'auth-storage',
        }
    )
);
