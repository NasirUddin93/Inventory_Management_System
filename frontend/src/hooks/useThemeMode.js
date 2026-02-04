import { useState, useCallback, useEffect } from 'react';
import { lightTheme, darkTheme } from '../theme';

/**
 * Custom hook for managing theme mode (light/dark)
 * Persists user preference to localStorage
 */
export const useThemeMode = () => {
  // Get initial theme from localStorage or system preference
  const getInitialMode = () => {
    try {
      const saved = localStorage.getItem('themeMode');
      if (saved) return saved;
    } catch (e) {
      console.warn('localStorage not available:', e);
    }

    // Check system preference
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (e) {
      console.warn('matchMedia not available:', e);
    }
    return 'light';
  };

  const [mode, setMode] = useState(getInitialMode());

  // Save preference to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('themeMode', mode);
    } catch (e) {
      console.warn('Could not save theme preference:', e);
    }
  }, [mode]);

  // Toggle theme mode
  const toggleTheme = useCallback(() => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  }, []);

  // Get current theme object
  const theme = mode === 'light' ? lightTheme : darkTheme;

  return {
    mode,
    theme,
    toggleTheme,
    isDark: mode === 'dark',
    isLight: mode === 'light',
  };
};

export default useThemeMode;
