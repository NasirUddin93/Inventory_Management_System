import { createTheme } from '@mui/material/styles';

/**
 * Light theme configuration
 */
export const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            light: '#E3F2FD',
            main: '#2196F3',
            dark: '#1976D2',
        },
        secondary: {
            main: '#FF9800',
        },
        success: { main: '#4CAF50' },
        warning: { main: '#FFC107' },
        error: { main: '#F44336' },
        info: { main: '#2196F3' },
        background: {
            default: '#F8FAFC',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#0F172A',
            secondary: '#475569',
        },
    },
    typography: {
        fontFamily: ['Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
        h1: { fontSize: 32, fontWeight: 700 },
        h2: { fontSize: 24, fontWeight: 700 },
        h3: { fontSize: 20, fontWeight: 600 },
        body1: { fontSize: 14 },
        body2: { fontSize: 12 },
    },
    shape: {
        borderRadius: 8,
    },
});

/**
 * Dark theme configuration
 */
export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            light: '#64B5F6',
            main: '#2196F3',
            dark: '#1565C0',
        },
        secondary: {
            main: '#FFB74D',
        },
        success: { main: '#66BB6A' },
        warning: { main: '#FFA726' },
        error: { main: '#EF5350' },
        info: { main: '#29B6F6' },
        background: {
            default: '#121212',
            paper: '#1E1E1E',
        },
        text: {
            primary: '#FFFFFF',
            secondary: '#B0BEC5',
        },
    },
    typography: {
        fontFamily: ['Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
        h1: { fontSize: 32, fontWeight: 700 },
        h2: { fontSize: 24, fontWeight: 700 },
        h3: { fontSize: 20, fontWeight: 600 },
        body1: { fontSize: 14 },
        body2: { fontSize: 12 },
    },
    shape: {
        borderRadius: 8,
    },
});

// Default to light theme for backward compatibility
const theme = lightTheme;

export default theme;
