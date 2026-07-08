import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  subtext: string;
  border: string;
  primary: string;
  danger: string;
  success: string;
  card: string;
}

export interface Theme {
  isDark: boolean;
  colors: ThemeColors;
}

interface ThemeContextValue extends Theme {
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  text: '#1C1E21',
  subtext: '#6C757D',
  border: '#E9ECEF',
  primary: '#4F46E5',
  danger: '#EF4444',
  success: '#10B981',
  card: '#FFFFFF',
};

const darkColors: ThemeColors = {
  background: '#0F0F12',
  surface: '#1C1C23',
  text: '#F1F1F6',
  subtext: '#8E8EA0',
  border: '#2C2C35',
  primary: '#818CF8',
  danger: '#F87171',
  success: '#34D399',
  card: '#1C1C23',
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === 'dark');

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      colors: isDark ? darkColors : lightColors,
      toggleTheme: () => setIsDark((prev) => !prev),
    }),
    [isDark]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
