import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type Theme } from '@/lib/theme-context';

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem('varahi-theme');
  return savedTheme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('varahi-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
