// src/hooks/useConfig.ts
import { useContext } from 'react';
import { ConfigContext } from '../context/ConfigContext';

export const useConfig = () => {
  const context = useContext(ConfigContext);

  // Safety check: Ensure the hook is used within a Provider
  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }

  // 1. Return the raw config and theme
  const { config } = context;

  const getPageConfig = (pageId: string) => {
    return config.pages[pageId as keyof typeof config.pages];
  };

  const getComponentStyles = (type: string) => {
    // Logic to merge global theme with specific component overrides
    return {
      color: config.theme.primaryColor,
      padding: config.theme.spacing,
      borderRadius: config.theme.borderRadius,
    };
  };

  return {
    config,
    theme: config.theme,
    getPageConfig,
    getComponentStyles
  };
};