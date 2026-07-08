import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export interface Theme {
  isDark: boolean;
  colors: {
    background: string;
    surface: string;
    text: string;
    subtext: string;
    border: string;
    primary: string;
    danger: string;
    card: string;
  };
}

const lightColors: Theme['colors'] = {
  background: '#F5F6F8',
  surface: '#FFFFFF',
  text: '#1A1B1E',
  subtext: '#6B7280',
  border: '#E5E7EB',
  primary: '#2563EB',
  danger: '#DC2626',
  card: '#FFFFFF',
};

const darkColors: Theme['colors'] = {
  background: '#121212',
  surface: '#1E1E1E',
  text: '#F5F5F5',
  subtext: '#A1A1AA',
  border: '#2E2E2E',
  primary: '#3B82F6',
  danger: '#EF4444',
  card: '#1E1E1E',
};

interface ThemeContextValue extends Theme {
  toggleTheme: () => void;
  useSystemTheme: boolean;
  setUseSystemTheme: (value: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [useSystemTheme, setUseSystemTheme] = useState(true);
  const [manualDark, setManualDark] = useState(systemScheme === 'dark');

  const isDark = useSystemTheme ? systemScheme === 'dark' : manualDark;

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      colors: isDark ? darkColors : lightColors,
      toggleTheme: () => {
        setUseSystemTheme(false);
        setManualDark((prev) => !prev);
      },
      useSystemTheme,
      setUseSystemTheme,
    }),
    [isDark, useSystemTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
