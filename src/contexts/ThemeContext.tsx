import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'default' | 'olive' | 'autumn' | 'burgundy' | 'forest' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('app-theme') as Theme;
    return saved || 'default';
  });

  useEffect(() => {
    localStorage.setItem('app-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);

    // Apply theme-specific body classes
    const themeClasses: Record<Theme, string> = {
      'default': 'bg-white text-gray-900',
      'olive': 'bg-green-50 text-green-950',
      'autumn': 'bg-amber-50 text-amber-950',
      'burgundy': 'bg-red-950 text-red-50',
      'forest': 'bg-emerald-950 text-emerald-50',
      'dark': 'bg-gray-900 text-gray-100',
    };

    // Remove all theme classes
    Object.values(themeClasses).forEach(cls => {
      cls.split(' ').forEach(c => document.body.classList.remove(c));
    });

    // Add current theme classes
    themeClasses[theme].split(' ').forEach(cls => {
      document.body.classList.add(cls);
    });
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// Helper function to get theme-specific classes
export function getThemeClasses(theme: Theme) {
  const themes = {
    default: {
      bg: 'bg-white',
      surface: 'bg-gray-50',
      surfaceHover: 'hover:bg-gray-100',
      primary: 'bg-orange-500',
      primaryHover: 'hover:bg-orange-600',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      accent: 'text-orange-500',
      accentBg: 'bg-orange-500',
    },
    olive: {
      bg: 'bg-green-50',
      surface: 'bg-green-100',
      surfaceHover: 'hover:bg-green-200',
      primary: 'bg-green-600',
      primaryHover: 'hover:bg-green-700',
      text: 'text-green-950',
      textSecondary: 'text-green-800',
      border: 'border-green-300',
      accent: 'text-green-600',
      accentBg: 'bg-green-600',
    },
    dark: {
      bg: 'bg-gray-900',
      surface: 'bg-gray-800',
      surfaceHover: 'hover:bg-gray-700',
      primary: 'bg-gray-600',
      primaryHover: 'hover:bg-gray-500',
      text: 'text-gray-100',
      textSecondary: 'text-gray-400',
      border: 'border-gray-700',
      accent: 'text-gray-300',
      accentBg: 'bg-gray-600',
    },
    autumn: {
      bg: 'bg-amber-50',
      surface: 'bg-amber-100',
      surfaceHover: 'hover:bg-amber-200',
      primary: 'bg-amber-700',
      primaryHover: 'hover:bg-amber-800',
      text: 'text-amber-950',
      textSecondary: 'text-amber-800',
      border: 'border-amber-300',
      accent: 'text-amber-700',
      accentBg: 'bg-amber-700',
    },
    burgundy: {
      bg: 'bg-red-950',
      surface: 'bg-red-900',
      surfaceHover: 'hover:bg-red-800',
      primary: 'bg-red-700',
      primaryHover: 'hover:bg-red-600',
      text: 'text-red-50',
      textSecondary: 'text-red-300',
      border: 'border-red-800',
      accent: 'text-red-400',
      accentBg: 'bg-red-700',
    },
    forest: {
      bg: 'bg-emerald-950',
      surface: 'bg-emerald-900',
      surfaceHover: 'hover:bg-emerald-800',
      primary: 'bg-emerald-700',
      primaryHover: 'hover:bg-emerald-600',
      text: 'text-emerald-50',
      textSecondary: 'text-emerald-300',
      border: 'border-emerald-800',
      accent: 'text-emerald-400',
      accentBg: 'bg-emerald-700',
    },
  };

  return themes[theme];
}
