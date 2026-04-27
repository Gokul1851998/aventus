// src/hooks/useTheme.ts
import { useContext } from 'react';
import { ConfigContext } from '../context/ConfigContext';

export const useTheme = () => {
  const context = useContext(ConfigContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ConfigProvider');
  }

  // 1. Encapsulate logic related strictly to theming
  const { theme, activeThemeKey, toggleTheme } = context;

  // 2. Add an additional helper logic (Requirement: Encapsulate logic)
  const isDarkMode = activeThemeKey === 'dark';

  return {
    theme,
    activeThemeKey,
    toggleTheme,
    isDarkMode
  };
};
