import {useCallback, useEffect, useState} from 'react';

const THEME_STORAGE_KEY = 'hwww_ui_theme_v1';

export function useTheme(defaultTheme = 'dark') {
    const [theme, setTheme] = useState(() => {
        try {
            return window.localStorage.getItem(THEME_STORAGE_KEY) || defaultTheme;
        } catch {
            return defaultTheme;
        }
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // Ignore storage errors
        }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }, []);

    return {
        theme,
        isDark: theme === 'dark',
        toggleTheme,
    };
}