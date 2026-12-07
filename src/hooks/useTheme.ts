import { useDarkMode } from './useDarkMode';

export function useTheme() {
  const { isDarkMode } = useDarkMode();

  const theme = {
    // Backgrounds - utilise les variables CSS
    bgPrimary: 'var(--bg-primary)',
    bgSecondary: 'var(--bg-secondary)',
    bgTertiary: 'var(--bg-tertiary)',
    
    // Text - utilise les variables CSS
    textPrimary: 'var(--text-primary)',
    textSecondary: 'var(--text-secondary)',
    textTertiary: 'var(--text-tertiary)',
    
    // Borders - utilise les variables CSS
    border: 'var(--border-color)',
    borderLight: 'var(--bg-tertiary)',
    
    // Colors (toujours les mêmes en mode clair/sombre)
    primary: '#6366f1',
    primaryDark: '#4f46e5',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    
    // Shadows - utilise les variables CSS
    shadow: 'var(--shadow-color)',
    shadowLg: '0 10px 15px var(--shadow-color)',
    
    // Status colors (légèrement ajustées pour le mode sombre)
    statusSuccess: isDarkMode ? '#22c55e' : '#16a34a',
    statusWarning: isDarkMode ? '#fbbf24' : '#d97706',
    statusError: isDarkMode ? '#f87171' : '#dc2626',
    statusInfo: isDarkMode ? '#60a5fa' : '#2563eb',
  };

  return { isDarkMode, theme };
}
