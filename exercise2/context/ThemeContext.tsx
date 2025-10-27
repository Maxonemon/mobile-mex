import React, { createContext, useContext, useState, ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';

type Theme = {
  background: string;
  text: string;
  card: string;
  primary: string;
};

const themes: Record<ThemeMode, Theme> = {
  light: {
    background: '#ffffff',
    text: '#000000',
    card: '#f0f0f0',
    primary: '#007AFF',
  },
  dark: {
    background: '#000000',
    text: '#ffffff',
    card: '#1c1c1e',
    primary: '#0A84FF',
  },
};

type ThemeContextValue = {
  mode: ThemeMode;
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>('light');

  const toggleTheme = () => setMode((m) => (m === 'light' ? 'dark' : 'light'));

  const value: ThemeContextValue = {
    mode,
    theme: themes[mode],
    isDark: mode === 'dark',
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

export default ThemeContext;
