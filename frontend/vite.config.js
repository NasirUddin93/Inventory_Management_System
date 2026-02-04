import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    server: {
        port: 5173,
    },
    optimizeDeps: {
        include: ['react', 'react-dom', '@mui/material', '@emotion/react', '@emotion/styled'],
    },
});
