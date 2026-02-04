import { createTheme } from '@mui/material/styles';

const theme = createTheme({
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

export default theme;
