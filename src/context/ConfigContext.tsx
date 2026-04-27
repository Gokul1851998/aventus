import React, { createContext, useContext, useState, useEffect } from 'react';
import { appConfig } from '../config/appConfig'; 

export type ThemeKey = keyof typeof appConfig.themes;
export type ThemeObj = typeof appConfig.themes.light;

interface ConfigContextType {
  config: typeof appConfig;
  theme: ThemeObj;
  activeThemeKey: ThemeKey;
  toggleTheme: () => void;
  getPageConfig: (pageId: string) => any;
}

export const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeThemeKey, setActiveThemeKey] = useState<ThemeKey>(
    appConfig.defaultTheme as ThemeKey
  );

  const theme = appConfig.themes[activeThemeKey];

  const toggleTheme = () => {
    setActiveThemeKey(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const getPageConfig = (pageId: string) => {
    return appConfig.pages[pageId as keyof typeof appConfig.pages];
  };

  // Inject CSS variables to the document root so Tailwind arbitrary properties can pick them up
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primaryColor);
    root.style.setProperty('--color-secondary', theme.secondaryColor);
    root.style.setProperty('--color-bg', theme.backgroundColor);
    root.style.setProperty('--color-surface', theme.surfaceColor);
    root.style.setProperty('--color-text', theme.textColor);
    root.style.setProperty('--color-muted', theme.textMuted);
    root.style.setProperty('--color-border', theme.borderColor);
    root.style.setProperty('--border-radius', theme.borderRadius);
    root.style.setProperty('--spacing', theme.spacing);
    
    // Toggle dark class for Tailwind
    if (activeThemeKey === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, activeThemeKey]);

  const value = {
    config: appConfig,
    theme,
    activeThemeKey,
    toggleTheme,
    getPageConfig
  };

  return (
    <ConfigContext.Provider value={value}>
      <div 
        className="min-h-screen transition-colors duration-300"
        style={{ 
          backgroundColor: 'var(--color-bg)', 
          color: 'var(--color-text)',
          fontFamily: theme.fontFamily 
        }}
      >
        {children}
      </div>
    </ConfigContext.Provider>
  );
};