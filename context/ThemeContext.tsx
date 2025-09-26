import { createContext } from 'react';

interface ThemeType {
  currentTheme: string;
  handleThemeSwitch: (value: string) => void;
}

export const ThemeContext = createContext<ThemeType>({
  currentTheme: 'dark',
  handleThemeSwitch: () => {},
});
