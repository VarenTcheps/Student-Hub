import { createContext, useContext } from 'react';
import { Colors, ColorScheme } from '../constants/colors';

interface ThemeContextType {
  colors: typeof Colors.light;
  scheme: ColorScheme;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextType>({
  colors: Colors.light,
  scheme: 'light',
  isDark: false,
});

export const useTheme = () => useContext(ThemeContext);
