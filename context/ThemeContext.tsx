import { type ReactNode, createContext, useEffect } from 'react';
import { LS_KEYS } from '@/constants/localStorageConst';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface ThemeType {
  currentTheme: string;
  handleThemeSwitch: (value: string) => void;
}

export const ThemeContext = createContext<ThemeType>({
  currentTheme: 'dark',
  handleThemeSwitch: () => {},
});

function ThemeContextProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage(LS_KEYS.theme, 'dark');

  useEffect(() => {
    document.body.className = `${theme}-theme`;
  }, [theme]);

  const handleThemeSwitch = (theme: string): void => {
    setTheme(theme);
  };

  return (
    <ThemeContext
      value={{ currentTheme: theme, handleThemeSwitch: handleThemeSwitch }}
    >
      {children}
    </ThemeContext>
  );
}

export default ThemeContextProvider;
